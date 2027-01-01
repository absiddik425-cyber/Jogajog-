import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {getAuth} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {getFirestore} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {getFunctions} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-functions.js";
import {getAnalytics,isSupported} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-analytics.js";
import {firebaseConfig} from "./config.js";
export const app=initializeApp(firebaseConfig),auth=getAuth(app),db=getFirestore(app),functions=getFunctions(app,"asia-south1");
// Initialize GA4 only in supported browser environments.
export const analyticsReady=isSupported().then(supported=>supported?getAnalytics(app):null).catch(()=>null);
