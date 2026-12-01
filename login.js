import { auth } from "./firebase.js";
import { signInWithEmailAndPassword, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
const form=document.querySelector("#loginForm"), msg=document.querySelector("#loginMessage");
onAuthStateChanged(auth, async user=>{
  if(!user) return;
  try { const token=await user.getIdTokenResult(true); if(token.claims.admin===true) location.replace("dashboard.html"); else { await auth.signOut(); msg.textContent="This account is not authorized as an administrator."; } }
  catch(e){ msg.textContent="Could not verify admin access. Please try again."; }
});
form.addEventListener("submit",async e=>{
  e.preventDefault(); msg.textContent="Signing in and checking permissions…";
  try { const cred=await signInWithEmailAndPassword(auth,document.querySelector("#email").value.trim(),document.querySelector("#password").value); const token=await cred.user.getIdTokenResult(true); if(token.claims.admin===true) location.replace("dashboard.html"); else { await auth.signOut(); msg.textContent="Access denied: this Firebase account has no admin permission."; } }
  catch(err){ msg.textContent="Sign-in failed. Check your email and password."; }
});