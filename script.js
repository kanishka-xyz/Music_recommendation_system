// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyB53HRoK9rYfeF0wEQFISoR83XQn6SRqt4",
    authDomain: "music-database-7fe72.firebaseapp.com",
    databaseURL: "https://music-database-7fe72-default-rtdb.firebaseio.com",
    projectId: "music-database-7fe72",
    storageBucket: "music-database-7fe72.appspot.com",
    messagingSenderId: "642935357785",
    appId: "1:642935357785:web:7ecd73f0e715119f358c48"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const auth = firebase.auth();

// Load songs from Firestore
async function loadSongs() {
    try {
        const songsRef = db.collection("songs").limit(10);
        const snapshot = await songsRef.get();

        if (snapshot.empty) {
            console.warn("No songs found in the database.");
            document.getElementById("song-list").innerHTML = "<p>No songs available.</p>";
            return;
        }

        const songs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        displaySongs(songs);
    } catch (error) {
        console.error("Error loading songs:", error);
        alert("Failed to load songs.");
    }
}

// Display songs in the UI
function displaySongs(songs) {
    const songList = document.getElementById("song-list");
    songList.innerHTML = "";

    songs.forEach(song => {
        const songDiv = document.createElement("div");
        songDiv.classList.add("song");
        songDiv.innerHTML = `
            <h3>${song.track_name || "No Title"}</h3>
            <p>Artist: ${song.artists || "Unknown"}</p>
            <p>Genre: ${song.track_genre || "Not Specified"}</p>
            <button onclick="likeSong('${song.id}', '${escapeHTML(song.track_name)}')">❤️ Like</button>
        `;
        songList.appendChild(songDiv);
    });
}

// Like a song and redirect to recommendations
async function likeSong(trackId, trackName) {
    const user = auth.currentUser;
    if (!user) {
        alert("Please log in to like songs.");
        return;
    }

    try {
        const userLikesRef = db.collection("user_likes").doc(user.uid);
        await userLikesRef.set({
            liked_songs: firebase.firestore.FieldValue.arrayUnion({ trackId, trackName })
        }, { merge: true });

        alert(`Liked: ${trackName}`);
        
        // 🔥 Store liked song in session storage to use in recommendations page
        sessionStorage.setItem("likedSongId", trackId);
        sessionStorage.setItem("likedSongName", trackName);

        // Redirect to recommendations page
        window.location.href = "recommendations.html";  
    } catch (error) {
        console.error("Error liking song:", error);
        alert("Failed to like the song.");
    }
}

// Prevent XSS attacks by escaping HTML
function escapeHTML(str) {
    return str.replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Run on page load
window.onload = () => {
    auth.onAuthStateChanged(user => {
        if (user) {
            loadSongs();
        } else {
            window.location.href = "login.html";
        }
    });
};
