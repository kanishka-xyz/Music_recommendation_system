// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.3.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.3.1/firebase-auth.js";

// Firebase Configuration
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

// Wait until DOM is fully loaded
window.addEventListener("load", () => {
    const loginForm = document.getElementById("login-form");
    if (!loginForm) return;

    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const errorMessage = document.createElement("p");
    loginForm.appendChild(errorMessage);

    // Handle Login
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            console.log("Login successful:", userCredential.user);
            window.location.href = "dashboard.html";
        } catch (error) {
            console.error("Login error:", error.message);
            errorMessage.textContent = "Invalid email or password. Please try again.";
        }
    });
});
