import Peer from 'peerjs';

export class LobbyManager {
    constructor() {
        this.peer = new Peer();
        this.connection = null;
        this.isHost = false;
        this.onStateChangeCallback = null;
        this.roomCode = null;

        this.peer.on('connection', (conn) => {
            this.connection = conn;
            this.setupConnectionHandlers();
            if (this.onStateChangeCallback) this.onStateChangeCallback('LOBBY_JOINED');
        });
    }

    async createRoom() {
        this.roomCode = Math.floor(100000 + Math.random() * 900000).toString();

        if (this.peer) this.peer.destroy();
        this.peer = new Peer(this.roomCode);

        return new Promise((resolve, reject) => {
            this.peer.on('open', (id) => {
                this.isHost = true;
                resolve(id);
            });
            this.peer.on('error', (err) => {
                console.error("Erreur PeerJS:", err);
                reject(err);
            });
        });
    }

    joinRoom(roomId) {
        this.connection = this.peer.connect(roomId);
        this.setupConnectionHandlers();
    }

    setupConnectionHandlers() {
        this.connection.on('open', () => {
            if (this.onStateChangeCallback) this.onStateChangeCallback('LOBBY_JOINED');
        });
        this.connection.on('data', (data) => {
            if (data.type === 'START_GAME' && this.onStateChangeCallback) {
                this.onStateChangeCallback('GAME_START');
            }
        });
    }

    onStateChange(callback) { this.onStateChangeCallback = callback; }
}
