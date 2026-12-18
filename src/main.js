import { LobbyManager } from './network/lobby.js';

const lobby = new LobbyManager();

document.addEventListener('DOMContentLoaded', () => {
    const homeScreen = document.getElementById('home-screen');
    const lobbyScreen = document.getElementById('lobby-screen');
    const createBtn = document.getElementById('create-btn');
    const joinBtn = document.getElementById('join-btn');
    const roomIdInput = document.getElementById('room-id');
    const displayRoomId = document.getElementById('display-room-id');

    lobby.onStateChange((state) => {
        if (state === 'LOBBY_JOINED') {
            homeScreen.style.display = 'none';
            lobbyScreen.style.display = 'block';
        } else if (state === 'GAME_START') {
            lobbyScreen.style.display = 'none';
            document.getElementById('game-screen').style.display = 'block';
        }
    });

    createBtn.addEventListener('click', async () => {
        try {
            const id = await lobby.createRoom();
            // Show the raw peer ID for now to ensure connection works,
            // but we can add logic to map this to a 6-digit code later.
            displayRoomId.innerText = id;
            homeScreen.style.display = 'none';
            lobbyScreen.style.display = 'block';
        } catch (error) {
            console.error('Failed to create room:', error);
            alert('Failed to create room. Please try again.');
        }
    });

    joinBtn.addEventListener('click', () => {
        const roomId = roomIdInput.value.trim();
        if (roomId) {
            lobby.joinRoom(roomId);
        } else {
            alert('Please enter a Room ID');
        }
    });
});
