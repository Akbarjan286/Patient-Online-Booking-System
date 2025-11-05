import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-analytics.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBrlxeqfruiZAVJK-ycPMawOcOMAifqzuQ",
  authDomain: "patient-booking-system-682be.firebaseapp.com",
  databaseURL: "https://patient-booking-system-682be-default-rtdb.firebaseio.com/",
  projectId: "patient-booking-system-682be",
  storageBucket: "patient-booking-system-682be.firebasestorage.app",
  messagingSenderId: "926789034017",
  appId: "1:926789034017:web:c5840d1e4a1290a3d90360",
  measurementId: "G-Q3RZ1X2XPJ"
};

export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getDatabase(app);
