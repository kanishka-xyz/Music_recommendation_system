// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.3.1/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/11.3.1/firebase-auth.js";

// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyB53HRoK9rYfeF0wEQFISoR83XQn6SRqt4",
    authDomain: "music-database-7fe72.firebaseapp.com",
    databaseURL: "https://music-database-7fe72-default-rtdb.firebaseio.com",
    projectId: "music-database-7fe72",
    storageBucket: "music-database-7fe72.appspot.com", // Fixed incorrect domain
    messagingSenderId: "642935357785",
    appId: "1:642935357785:web:7ecd73f0e715119f358c48"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Ensure user is authenticated on every page
onAuthStateChanged(auth, (user) => {
    if (!user) {
        window.location.href = "login.html"; // Redirect to login if not authenticated
    }
});

// Logout functionality
const logoutBtn = document.getElementById("logout-btn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
        try {
            await signOut(auth);
            window.location.href = "login.html"; // Redirect to login page after logout
        } catch (error) {
            console.error("Logout Error:", error.message);
        }
    });
}
