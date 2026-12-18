import Peer from 'peerjs';

export class GameSync {
    constructor(gameId) {
        this.peer = new Peer(gameId);
        this.connection = null;
        this.onMoveCallback = null;
    }

    async connect(remoteId) {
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

    sendMove(move) {
        if (this.connection) {
            this.connection.send(move);
        }
    }

    onMove(callback) {
        this.onMoveCallback = callback;
    }
}
