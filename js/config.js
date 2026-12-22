// Paste your Firebase web-app config here (Firebase console > Project settings > Your apps).
export const firebaseConfig={apiKey:"YOUR_API_KEY",authDomain:"YOUR_PROJECT.firebaseapp.com",projectId:"YOUR_PROJECT",storageBucket:"YOUR_PROJECT.appspot.com",messagingSenderId:"YOUR_SENDER_ID",appId:"YOUR_APP_ID"};
// STUN works for many networks; add a TURN server for reliable calls behind strict NATs.
export const ICE=[{urls:"stun:stun.l.google.com:19302"}/*,{urls:"turn:YOUR_TURN",username:"u",credential:"p"}*/];
export const DEFAULT_CC="+880"; // used when syncing local-format contact numbers