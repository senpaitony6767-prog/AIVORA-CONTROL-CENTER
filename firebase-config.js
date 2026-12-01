// AIVORA Firebase Web App configuration.
// Firebase web config is public by design. Secure access with Firebase Authentication
// and Firestore Security Rules; never put service-account private keys in frontend code.
export const firebaseConfig = {
  apiKey: "AIzaSyC9B1tr2Ga9Ij2gmDhmQv1PNCS7CgxewaE",
  authDomain: "aivora-5cc11.firebaseapp.com",
  projectId: "aivora-5cc11",
  storageBucket: "aivora-5cc11.firebasestorage.app",
  messagingSenderId: "263533681342",
  appId: "1:263533681342:web:694ca4cf7ce341b7905cef",
  measurementId: "G-BB4JSR6GKD"
};

export const firebaseConfigured = !Object.values(firebaseConfig).some(
  value => String(value).includes("YOUR_")
);
