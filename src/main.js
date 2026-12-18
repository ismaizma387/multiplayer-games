import { initLobby } from './network/lobby.js';

document.addEventListener('DOMContentLoaded', () => {
    const createBtn = document.getElementById('create-btn');
    const joinBtn = document.getElementById('join-btn');
    const roomIdInput = document.getElementById('room-id');

    createBtn.addEventListener('click', async () => {
        const { roomId } = await initLobby();
        alert(`Room created! Share this ID: ${roomId}`);
        // Here we would transition to the game board
    });

    joinBtn.addEventListener('click', () => {
        const roomId = roomIdInput.value;
        if (roomId) {
            alert(`Joining room: ${roomId}`);
            // Here we would initialize the game with this ID
        }
    });

    console.log('Lobby initialisé');
});
