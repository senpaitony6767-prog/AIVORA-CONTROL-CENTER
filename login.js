import { auth } from "./firebase.js";
import { OWNER_UID } from "./owner-config.js";
import { signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
const form=document.querySelector("#loginForm"), msg=document.querySelector("#loginMessage");
onAuthStateChanged(auth, async user=>{
  if(!user) return;
  if(user.uid===OWNER_UID){ location.replace("dashboard.html"); }
  else { await signOut(auth); msg.textContent="This account is not authorized to access AIVORA Control Center."; }
});
form.addEventListener("submit",async e=>{
  e.preventDefault(); msg.textContent="Signing in and checking owner access…";
  try {
    const cred=await signInWithEmailAndPassword(auth,document.querySelector("#email").value.trim(),document.querySelector("#password").value);
    if(cred.user.uid===OWNER_UID) location.replace("dashboard.html");
    else { await signOut(auth); msg.textContent="Access denied: this is not the owner account."; }
  } catch(err){ msg.textContent="Sign-in failed. Check your email and password."; }
});
