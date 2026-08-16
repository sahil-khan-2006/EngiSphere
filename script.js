// SUBJECT TOGGLE

const buttons = document.querySelectorAll(".subject-btn");

buttons.forEach((button) => {

    button.addEventListener("click", () => {

        const content = button.nextElementSibling;

        if(content.style.display === "grid"){

            content.style.display = "none";

        }

        else{

            content.style.display = "grid";

        }

    });

});


// FIREBASE IMPORTS

import { initializeApp }

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {

    getAuth,

    onAuthStateChanged,

    signOut

}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";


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

const auth = getAuth(app);


// LOGIN PAGE URL

const loginPage =

"login.html";


// USER INFO

const userInfo = document.getElementById("userInfo");


// CHECK LOGIN

onAuthStateChanged(auth, (user) => {

    if(!user){

        // NOT LOGGED IN

        window.location.href = loginPage;

    }

    else{

        // SHOW USER INFO

        userInfo.innerHTML =

        `
        ${user.displayName}
        `;

    }

});


// LOGOUT

const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", async () => {

    await signOut(auth);

    window.location.href = loginPage;

});