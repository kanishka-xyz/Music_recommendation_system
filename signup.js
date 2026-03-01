// Import required Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.3.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.3.1/firebase-auth.js";
import { getFirestore, doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.3.1/firebase-firestore.js";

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
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Get references to form and input fields
const signupForm = document.getElementById("signup-form");
const emailInput = document.getElementById("email");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");

// Create an error message element
const errorMessage = document.createElement("p");
errorMessage.style.color = "red";
signupForm.appendChild(errorMessage); // Append error message below form

// Handle signup form submission
signupForm.addEventListener("submit", async (e) => {
    e.preventDefault(); // Prevent page reload

    const email = emailInput.value.trim();
    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    if (!email || !username || !password) {
        errorMessage.textContent = "All fields are required!";
        return;
    }

    try {
        // Create user in Firebase Authentication
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Store user details in Firestore
        await setDoc(doc(db, "users", user.uid), {
            uid: user.uid,
            email: user.email,
            username: username,
            createdAt: serverTimestamp(),
        });

        console.log("User added to Firestore successfully!");
        alert("Signup successful! Redirecting to login...");

        // Redirect to login page
        window.location.href = "login.html";
    } catch (error) {
        console.error("Error signing up:", error.message);

        // Handle specific errors
        if (error.code === "auth/email-already-in-use") {
            errorMessage.textContent = "This email is already registered! Try logging in instead.";
            setTimeout(() => {
                window.location.href = "login.html"; // Redirect to login page after 3 sec
            }, 3000);
        } else {
            errorMessage.textContent = `Error: ${error.message}`; // Display other errors
        }
    }
});
