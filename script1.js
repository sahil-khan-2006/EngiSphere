// FIREBASE IMPORTS

import { initializeApp }

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { getAnalytics }

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-analytics.js";

import {

    getAuth,

    GoogleAuthProvider,

    signInWithPopup,

    signOut,

    onAuthStateChanged

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";


// FIRESTORE IMPORTS

import {

    getFirestore,

    doc,

    setDoc

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


// FIREBASE CONFIG

const firebaseConfig = {

    apiKey: "AIzaSyABPR495q81Sc2ow38cYKGlZ7Ib9lmpRjs",

    authDomain: "notenium-5df78.firebaseapp.com",

    projectId: "notenium-5df78",

    storageBucket: "notenium-5df78.firebasestorage.app",

    messagingSenderId: "566329275429",

    appId: "1:566329275429:web:652285290ffa6b0acb3bcc",

    measurementId: "G-GN7TDNZZRN"

};


// INITIALIZE FIREBASE

const app = initializeApp(firebaseConfig);

const analytics = getAnalytics(app);

const auth = getAuth(app);

const db = getFirestore(app);


// REDIRECT URL

const redirectURL = "index.html";


// ELEMENTS

const googleLoginBtn = document.getElementById("googleLoginBtn");

const logoutBtn = document.getElementById("logoutBtn");

const userBox = document.getElementById("userBox");


// GOOGLE LOGIN

googleLoginBtn.addEventListener("click", async () => {

    const provider = new GoogleAuthProvider();

    try{

        const result = await signInWithPopup(

            auth,

            provider

        );

        const user = result.user;

        // SAVE USER DATA TO FIRESTORE

        await setDoc(doc(db, "users", user.uid), {

            uid: user.uid,

            name: user.displayName,

            email: user.email,

            photo: user.photoURL,

            provider: "google",

            createdAt: new Date()

        });

        alert("Google Login Successful 🚀");

        // REDIRECT TO ENGISPHERE

        window.location.href = redirectURL;

    }

    catch(error){

        alert(error.message);

    }

});


// LOGOUT

logoutBtn.addEventListener("click", async () => {

    try{

        await signOut(auth);

        alert("Logged Out");

    }

    catch(error){

        alert(error.message);

    }

});


// AUTH STATE

onAuthStateChanged(auth, (user) => {

    if(user){

        userBox.innerHTML =

        `
        <p>
            Logged in as:
            <b>${user.displayName}</b>
        </p>

        <p>
            ${user.email}
        </p>
        `;

        logoutBtn.style.display = "block";

        googleLoginBtn.style.display = "none";

    }

    else{

        userBox.innerHTML = "";

        logoutBtn.style.display = "none";

        googleLoginBtn.style.display = "block";

    }

});
