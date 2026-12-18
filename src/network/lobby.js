import Peer from 'peerjs';

export async function initLobby() {
    const peer = new Peer();
    return new Promise((resolve) => {
        peer.on('open', (id) => {
            resolve({ roomId: id, peer });
        });
    });
}