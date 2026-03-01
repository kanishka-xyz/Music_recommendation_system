import { initializeApp } from "https://www.gstatic.com/firebasejs/11.3.1/firebase-app.js";
import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/11.3.1/firebase-firestore.js";

// 🔥 Firebase Config
const firebaseConfig = {
    apiKey: "AIzaSyB53HRoK9rYfeF0wEQFISoR83XQn6SRqt4",
    authDomain: "music-database-7fe72.firebaseapp.com",
    projectId: "music-database-7fe72",
    storageBucket: "music-database-7fe72.appspot.com",
    messagingSenderId: "642935357785",
    appId: "1:642935357785:web:7ecd73f0e715119f358c48"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// 🎯 Function to fetch albums from Firestore
async function loadAlbums() {
    try {
        const albumsRef = collection(db, "albums");
        const albumsSnap = await getDocs(albumsRef);
        
        const albumList = document.getElementById("album-list");
        albumList.innerHTML = "<h2>Albums</h2>";

        albumsSnap.forEach(doc => {
            const album = doc.data();
            const albumDiv = document.createElement("div");
            albumDiv.innerHTML = `
                <h3>${album.name || "Unknown Album"}</h3>
                <p>Artist: ${album.artist || "Unknown Artist"}</p>
                <p>Genre: ${album.genre || "Unknown Genre"}</p>
                <p>Release Year: ${album.release_year || "Unknown"}</p>
                <p>Songs: ${album.songs ? album.songs.join(", ") : "No Songs Available"}</p>
            `;
            albumList.appendChild(albumDiv);
        });

    } catch (error) {
        console.error("Error loading albums:", error);
    }
}

// Run function when page loads
loadAlbums();
