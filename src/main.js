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
            displayRoomId.innerText = id;
            homeScreen.style.display = 'none';
            lobbyScreen.style.display = 'block';
        } catch (error) {
            console.error('Failed to create room:', error);
            alert('Erreur lors de la création : ' + error.message);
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
