import { auth, db } from "./firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// Henter HTML-elementene vi trenger
const authBox = document.getElementById("auth-box");
const appBox = document.getElementById("app-box");
const welcomeText = document.getElementById("welcome-text");

// 1. Registrer ny bruker + lag profil i Firestore
document.getElementById("reg-btn").addEventListener("click", async () => {
  const name = document.getElementById("reg-name").value;
  const email = document.getElementById("reg-email").value;
  const password = document.getElementById("reg-password").value;

  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    const user = result.user;

    // Lagrer brukerprofilen i samlingen "users" med brukerens unike UID som ID
    await setDoc(doc(db, "users", user.uid), {
      name: name,
      email: email
    });

    welcomeText.textContent = "Hei, " + name + "!";
  } catch (error) {
    alert("Kunne ikke registrere: " + error.message);
  }
});

// 2. Logg inn
document.getElementById("login-btn").addEventListener("click", async () => {
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    alert("Feil ved innlogging: " + error.message);
  }
});

// 3. Logg ut
document.getElementById("logout-btn").addEventListener("click", async () => {
  await signOut(auth);
});

// 4. Lytter på om brukeren er logget inn eller ut
onAuthStateChanged(auth, async (user) => {
  if (user) {
    authBox.style.display = "none";
    appBox.style.display = "block";

    // Henter navnet fra Firestore-profilen
    const profileSnap = await getDoc(doc(db, "users", user.uid));
    if (profileSnap.exists()) {
      welcomeText.textContent = "Hei, " + profileSnap.data().name + "!";
    } else {
      welcomeText.textContent = "Hei, " + user.email + "!";
    }
  } else {
    authBox.style.display = "block";
    appBox.style.display = "none";
  }
});