import { initializeApp } from "https://www.gstatic.com/firebasejs/11.3.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.3.1/firebase-auth.js";
import { getFirestore, collection, doc, setDoc, getDoc, getDocs, query, where, limit } from "https://www.gstatic.com/firebasejs/11.3.1/firebase-firestore.js";

// Firebase Config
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
const auth = getAuth(app);
const db = getFirestore(app);

// 🎯 Function to load and store recommended songs
async function loadRecommendedSongs(user) {
    if (!user) {
        console.error("No user found!");
        return;
    }

    try {
        console.log("Fetching recommendations for user:", user.uid);
        const userLikesRef = doc(db, "user_likes", user.uid);
        const userLikesSnap = await getDoc(userLikesRef);

        if (!userLikesSnap.exists()) {
            console.warn("No liked songs found.");
            document.getElementById("recommended-list").innerHTML = "<p>No recommendations yet.</p>";
            return;
        }

        // 🎯 Extract liked songs & genres (limit to 10 to avoid Firestore 'in' limitation)
        const likedSongs = userLikesSnap.data().liked_songs || [];
        const likedSongIds = likedSongs.map(song => song.trackId).slice(0, 10);
        
        if (likedSongIds.length === 0) {
            document.getElementById("recommended-list").innerHTML = "<p>No recommendations yet.</p>";
            return;
        }

        // 🔥 Fetch liked songs data to extract their features
        const likedSongsQuery = query(collection(db, "songs"), where("track_id", "in", likedSongIds));
        const likedSongsSnap = await getDocs(likedSongsQuery);
        console.log(likedSongsSnap)
        let likedGenres = new Set();
        let featureBasedQueryParams = [];

        likedSongsSnap.forEach(doc => {
            const song = doc.data();
            likedGenres.add(song.track_genre);
            featureBasedQueryParams.push({
                genre: song.track_genre,
                popularity: song.popularity,
                danceability: song.danceability,
                energy: song.energy
            });
        });
        console.log(featureBasedQueryParams,likedGenres)
        if (likedGenres.size === 0) {
            document.getElementById("recommended-list").innerHTML = "<p>No recommendations found.No genres liked.</p>";
            return;
        }

        // 🎯 Fetch recommended songs based on similar genres, popularity, and energy
        let recommendedTrackIds = new Set();
        for (const { genre, popularity, danceability, energy } of featureBasedQueryParams) {
            const similarSongsQuery = query(
                collection(db, "songs"),
                where("track_genre", "==", genre),
                where("popularity", ">=", popularity - 10),
                where("popularity", "<=", popularity + 10),
                where("danceability", ">=", danceability - 0.1),
                where("danceability", "<=", danceability + 0.1),
                where("energy", ">=", energy - 0.1),
                where("energy", "<=", energy + 0.1),
                limit(5)
            );
            const similarSongsSnap = await getDocs(similarSongsQuery);

            similarSongsSnap.forEach(doc => recommendedTrackIds.add(doc.id));
        }

        if (recommendedTrackIds.size === 0) {
            document.getElementById("recommended-list").innerHTML = "<p>No recommendations found.</p>";
            return;
        }

        // 🔥 Fetch recommended song details
        const recommendedSongsQuery = query(collection(db, "songs"), where("track_id", "in", Array.from(recommendedTrackIds).slice(0, 10)));
        const recommendedSongsSnap = await getDocs(recommendedSongsQuery);

        const recommendedSongs = [];
        recommendedSongsSnap.forEach(doc => recommendedSongs.push({ id: doc.id, ...doc.data() }));

        console.log("Recommended Songs:", recommendedSongs);

        // 🔹 Store recommendations (Avoid overwriting by using { merge: true })
        const recommendationsRef = doc(db, "user_recommendations", user.uid);
        await setDoc(recommendationsRef, { recommended_songs: recommendedSongs }, { merge: true });

        displayRecommendations(recommendedSongs);
    } catch (error) {
        console.error("Error loading recommendations:", error);
        document.getElementById("recommended-list").innerHTML = "<p>Error loading recommendations.</p>";
    }
}

// 🎵 Display recommendations in HTML
function displayRecommendations(songs) {
    const songList = document.getElementById("recommended-list");
    songList.innerHTML = "<h2>Recommended Songs</h2>";

    if (songs.length === 0) {
        songList.innerHTML += "<p>No recommendations available.</p>";
        return;
    }

    songs.forEach(song => {
        const songDiv = document.createElement("div");
        songDiv.classList.add("song");
        songDiv.innerHTML = `
            <h3>${song.track_name || "No Title"}</h3>
            <p>Artist: ${song.artists || "Unknown"}</p>
            <p>Genre: ${song.track_genre || "Not Specified"}</p>
        `;
        songList.appendChild(songDiv);
    });
}

// Run when page loads
onAuthStateChanged(auth, user => {
    console.log("Auth State Changed:", user);
    if (user) {
        loadRecommendedSongs(user);
    } else {
        console.warn("User not logged in! Redirecting...");
        window.location.href = "login.html";
    }
});
