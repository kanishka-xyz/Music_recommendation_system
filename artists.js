import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/11.3.1/firebase-firestore.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.3.1/firebase-app.js";

// Firebase Config (Move this to firebase.js if needed)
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

// 🎯 Fetch and Display Artists
async function fetchArtists() {
    try {
        const artistsRef = collection(db, "artists");
        const artistsSnap = await getDocs(artistsRef);

        let artists = [];
        artistsSnap.forEach(doc => {
            let artistData = doc.data();
            artists.push({
                id: doc.id,
                name: artistData.name,
                songs: artistData.songs || []
            });
        });

        displayArtists(artists);
    } catch (error) {
        console.error("Error fetching artists:", error);
    }
}

// 🎨 Display Artists & Their Songs in the UI
function displayArtists(artists) {
    const artistList = document.getElementById("artist-list");
    artistList.innerHTML = "<h2>Artists</h2>";

    if (artists.length === 0) {
        artistList.innerHTML += "<p>No artists found.</p>";
        return;
    }

    artists.forEach(artist => {
        const artistDiv = document.createElement("div");
        artistDiv.classList.add("artist");
        artistDiv.innerHTML = `
            <h3>${artist.name}</h3>
            <p>Songs: ${artist.songs.length > 0 ? artist.songs.join(", ") : "No songs listed"}</p>
        `;
        artistList.appendChild(artistDiv);
    });
}

// 🔄 Run when page loads
document.addEventListener("DOMContentLoaded", () => {
    fetchArtists();
});
