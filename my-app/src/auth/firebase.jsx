import { initializeApp } from "firebase/app";
import {getAuth}  from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyCowPk7_EH7kMTDuxbSrSD4CE0T9SUDScI",
  authDomain: "path-gaurd-application.firebaseapp.com",
  databaseURL: "https://path-gaurd-application-default-rtdb.firebaseio.com",
  projectId: "path-gaurd-application",
  storageBucket: "path-gaurd-application.firebasestorage.app",
  messagingSenderId: "607857569804",
  appId: "1:607857569804:web:dfdcc295981c5f15acfe29",
  measurementId: "G-5X0FJY62Z3"
};

// Initialize Firebase
 const app = initializeApp(firebaseConfig);
 export const auth = getAuth(app)
