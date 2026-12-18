import Peer from 'peerjs';

export class GameSync {
    constructor(gameId, myColor = 'white') {
        this.peer = new Peer(gameId);
        this.connection = null;
        this.onMoveCallback = null;
        this.myId = null;
        this.opponentId = null;
        this.turn = 'white';
        this.myColor = myColor;
        this.gameOver = false;
        this.disconnected = false;
    }

    async connect(remoteId) {
        this.connection = this.peer.connect(remoteId);
        return new Promise((resolve) => {
            this.connection.on('open', () => {
                this.myId = this.connection.peer;
                resolve();
            });
            this.connection.on('data', (data) => {
                if (this.onMoveCallback) this.onMoveCallback(data);
            });
        });
    }

    setTurn(playerColor) {
        this.turn = playerColor;
    }

    canMove() {
        if (this.gameOver || this.disconnected) return false;
        return this.turn === this.myColor;
    }

    sendMove(move) {
        if (this.connection && !this.gameOver) {
            this.connection.send({ move, turn: this.turn });
        }
    }

    onMove(callback) {
        this.onMoveCallback = callback;
    }

    // Handle incoming moves from opponent
    handleIncomingMove(data) {
        if (this.disconnected || this.gameOver) return;
        // Validate it's opponent's turn
        if (data.turn && data.turn !== this.turn) {
            if (this.onMoveCallback) this.onMoveCallback(data.move);
        }
    }

    // Handle player disconnection
    handleDisconnect() {
        this.disconnected = true;
        if (this.connection) {
            this.connection.close();
            this.connection = null;
        }
    }

    // Handle player reconnection
    async reconnect(remoteId) {
        this.disconnected = false;
        this.connection = this.peer.connect(remoteId);
        return new Promise((resolve) => {
            this.connection.on('open', () => {
                resolve();
            });
            this.connection.on('data', (data) => {
                if (this.onMoveCallback) this.onMoveCallback(data);
            });
        });
    }

    // Start a new game or rematch
    newGame() {
        this.gameOver = false;
        this.disconnected = false;
        this.turn = 'white'; // Reset to white's turn
        if (this.connection) {
            this.connection.send({ type: 'new-game' });
        }
    }

    // Acknowledge a new game start
    onNewGame(callback) {
        this.connection.on('data', (data) => {
            if (data.type === 'new-game-ack') {
                callback();
            }
        });
    }
}
