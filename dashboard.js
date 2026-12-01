import { auth, db } from "./firebase.js";
import { OWNER_UID } from "./owner-config.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import { doc, getDoc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";
const $=s=>document.querySelector(s);
let owner=null;
onAuthStateChanged(auth,async user=>{
 if(!user){location.replace("index.html");return;}
 if(user.uid!==OWNER_UID){await signOut(auth);location.replace("index.html");return;}
 owner=user; $("#adminEmail").textContent=user.email||"Owner account";$("#accountStat").textContent="Owner account verified";
 try{await loadSettings();}
 catch(e){$("#accountStat").textContent="Connected; settings unavailable";$("#maintenanceFeedback").textContent="Could not load settings. Check the Firestore rules for site_control/public.";}
});
$("#year").textContent=new Date().getFullYear();
$("#logoutBtn").addEventListener("click",()=>signOut(auth).then(()=>location.replace("index.html")));
$("#menuBtn").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
async function loadSettings(){
 const snap=await getDoc(doc(db,"site_control","public"));
 const d=snap.exists()?snap.data():{};
 $("#maintenanceToggle").checked=d.maintenanceEnabled===true;
 $("#maintenanceTitle").value=d.maintenanceTitle||"AIVORA is under maintenance";
 $("#maintenanceMessage").value=d.maintenanceMessage||"We are upgrading our platform. Please check back soon.";
 $("#maintenanceReason").value=d.maintenanceReason||"";
 $("#returnTime").value=d.returnAt||"";
 $("#announcementText").value=d.announcement||"";
 updateMode();
}
function updateMode(){const on=$("#maintenanceToggle").checked;$("#modeStat").textContent=on?"Maintenance ON":"Online";$("#maintenanceStatus").textContent=on?"MAINTENANCE ON":"LIVE";$("#maintenanceStatus").className="status "+(on?"warning":"good");}
$("#maintenanceToggle").addEventListener("change",updateMode);
$("#saveMaintenance").addEventListener("click",async()=>{
 if(!owner||owner.uid!==OWNER_UID)return;$("#maintenanceFeedback").textContent="Saving…";
 try{
  await setDoc(doc(db,"site_control","public"),{maintenanceEnabled:$("#maintenanceToggle").checked,maintenanceTitle:$("#maintenanceTitle").value.trim(),maintenanceMessage:$("#maintenanceMessage").value.trim(),maintenanceReason:$("#maintenanceReason").value.trim(),returnAt:$("#returnTime").value,updatedAt:serverTimestamp(),updatedBy:owner.uid},{merge:true});
  updateMode();$("#maintenanceFeedback").textContent="Saved to Firestore. Main-site display still needs integration.";
 }catch(e){$("#maintenanceFeedback").textContent="Save failed. Check that Firestore rules allow this owner UID."; }
});
$("#saveAnnouncement").addEventListener("click",async()=>{
 if(!owner||owner.uid!==OWNER_UID)return;$("#announcementFeedback").textContent="Publishing…";
 try{await setDoc(doc(db,"site_control","public"),{announcement:$("#announcementText").value.trim(),announcementUpdatedAt:serverTimestamp(),updatedBy:owner.uid},{merge:true});$("#announcementFeedback").textContent="Saved. Main-site display still needs integration.";}
 catch(e){$("#announcementFeedback").textContent="Publish failed. Check that Firestore rules allow this owner UID.";}
});
