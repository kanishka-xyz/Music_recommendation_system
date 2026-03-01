
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/11.3.1/firebase-app.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyB53HRoK9rYfeF0wEQFISoR83XQn6SRqt4",
    authDomain: "music-database-7fe72.firebaseapp.com",
    databaseURL: "https://music-database-7fe72-default-rtdb.firebaseio.com",
    projectId: "music-database-7fe72",
    storageBucket: "music-database-7fe72.firebasestorage.app",
    messagingSenderId: "642935357785",
    appId: "1:642935357785:web:7ecd73f0e715119f358c48"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);

  console.log("Firebase connected.")
  