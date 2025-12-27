
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore, collection, addDoc, onSnapshot } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  
  apiKey: "AIzaSyAYnl03bgdRG5PK9GZKcV8ARzVwqbyezOI",
    authDomain: "warroom-app-8728a.firebaseapp.com",
    projectId: "warroom-app-8728a",
    storageBucket: "warroom-app-8728a.firebasestorage.app",
    messagingSenderId: "385112403268",
    appId: "1:385112403268:web:71e8d4fe368082d507bb11"
};

// Start the App
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// --- FUNCTIONS ---

// 1. Signup
window.doSignup = async () => {
    const e = document.getElementById('email').value;
    const p = document.getElementById('password').value;
    try {
        await createUserWithEmailAndPassword(auth, e, p);
        alert("Recruit Registered!");
    } catch (err) { alert(err.message); }
};

// 2. Login
window.doLogin = async () => {
    const e = document.getElementById('email').value;
    const p = document.getElementById('password').value;
    try {
        await signInWithEmailAndPassword(auth, e, p);
    } catch (err) { alert("Access Denied!"); }
};

// 3. Logout
window.doLogout = () => signOut(auth);

// 4. Check if User is Logged In
onAuthStateChanged(auth, (user) => {
    if (user) {
        document.getElementById('login-screen').style.display = 'none';
        document.getElementById('app-screen').style.display = 'block';
        startListening(); // Load data
    } else {
        document.getElementById('login-screen').style.display = 'block';
        document.getElementById('app-screen').style.display = 'none';
    }
});

// 5. Add Item to Database
window.addItem = async () => {
    const name = document.getElementById('itemName').value;
    const qty = document.getElementById('itemQty').value;
    await addDoc(collection(db, "supplies"), { name: name, qty: qty });
};

// 6. Listen for Database Changes (Real-time)
function startListening() {
    onSnapshot(collection(db, "supplies"), (snapshot) => {
        const list = document.getElementById('inventoryList');
        list.innerHTML = ""; // Clear list
        snapshot.forEach((doc) => {
            const item = doc.data();
            list.innerHTML += `<li>${item.name} : ${item.qty}</li>`;
        });
        
        // BONUS AI FEATURE: Simple Check
        if(list.children.length < 3) {
            document.getElementById('status').innerText = "⚠️ DANGER: Low Supplies";
        } else {
            document.getElementById('status').innerText = "✅ READY FOR WAR";
        }
    });
}