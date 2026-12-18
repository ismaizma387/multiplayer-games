import Peer from 'peerjs';

export class LobbyManager {
    constructor() {
        this.peer = new Peer();
        this.connection = null;
        this.isHost = false;
        this.onStateChangeCallback = null;

        this.peer.on('connection', (conn) => {
            this.connection = conn;
            this.setupConnectionHandlers();
            if (this.onStateChangeCallback) this.onStateChangeCallback('LOBBY_JOINED');
        });
    }

    async createRoom() {
        return new Promise((resolve) => {
            // Generate a 6-digit room code
            const roomCode = Math.floor(100000 + Math.random() * 900000).toString();
            this.isHost = true;
            // In a real scenario, you'd use this code with a signalling server.
            // With PeerJS, we'll use the generated peer ID as the room ID for now,
            // but we can map it or display our 6-digit code.
            this.peer.on('open', (id) => {
                // Using the generated ID for now to ensure connection works
                resolve(id);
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
