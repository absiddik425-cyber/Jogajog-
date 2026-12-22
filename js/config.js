// Firebase web-app configuration
export const firebaseConfig={
  apiKey:"AIzaSyCLsiNG3L9DZAtfQx835T81R26phSL833I",
  authDomain:"jogajog-apss-f3f52.firebaseapp.com",
  projectId:"jogajog-apss-f3f52",
  storageBucket:"jogajog-apss-f3f52.firebasestorage.app",
  messagingSenderId:"1060264707737",
  appId:"1:1060264707737:web:861428f5b6b4edf3dc5a08",
  measurementId:"G-61WVHVBZKT"
};
// STUN works for many networks; add a TURN server for reliable calls behind strict NATs.
export const ICE=[{urls:"stun:stun.l.google.com:19302"}/*,{urls:"turn:YOUR_TURN",username:"u",credential:"p"}*/];
export const DEFAULT_CC="+880"; // used when syncing local-format contact numbers
