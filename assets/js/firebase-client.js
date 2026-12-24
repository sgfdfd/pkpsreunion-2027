import { initializeApp } from "firebase/app";
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "firebase/app-check";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBaGZ1AzcU6vhFVt5QrKYkx2IycDDsCYMI",
  authDomain: "pkpsreunion-2027.firebaseapp.com",
  projectId: "pkpsreunion-2027",
  storageBucket: "pkpsreunion-2027.firebasestorage.app",
  messagingSenderId: "715363906633",
  appId: "1:715363906633:web:89a9f9770f87880d8abb98",
  measurementId: "G-4JHF7LQL01"
};

const app = initializeApp(firebaseConfig);
const appCheckSiteKey = import.meta.env.VITE_FIREBASE_APPCHECK_SITE_KEY;
if (appCheckSiteKey) {
  if (import.meta.env.DEV && import.meta.env.VITE_FIREBASE_APPCHECK_DEBUG_TOKEN) {
    self.FIREBASE_APPCHECK_DEBUG_TOKEN = import.meta.env.VITE_FIREBASE_APPCHECK_DEBUG_TOKEN;
  }
  initializeAppCheck(app, {
    provider: new ReCaptchaEnterpriseProvider(appCheckSiteKey),
    isTokenAutoRefreshEnabled: true
  });
}

export const db = getFirestore(app);
