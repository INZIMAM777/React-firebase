import "./App.css";
// import { getDatabase, ref, set } from "firebase/database";
import { useEffect, useState } from "react";
import {
  getAuth,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
} from "firebase/auth";
import { app } from "./utils/firebase";
import { SignIn } from "./pages/SignIn";
import { SignUp } from "./pages/SignUp";
import { FirebaseProvider } from "./context/FirebaseContext";
import { ProperFbCnt } from "./pages/ProperFbCnt";

// const db = getDatabase(app);
const auth = getAuth(app);

export const App = () => {
  // const putData = () => {
  //   set(ref(db, 'users/inzimam'), {
  //     id: 1,
  //     name: "inzimam",
  //     age: 21,
  //   })
  //   .then(() => {
  //     alert("Data successfully written!");
  //   })
  //   .catch((error) => {
  //     console.error("Error writing data: ", error);
  //     alert("Failed to write data.");
  //   });
  // }

  const signup = () => {
    createUserWithEmailAndPassword(auth, "inzimam@gmail.com", "inzi123").then(
      (value) => console.log(value)
    );
  };

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
            return (
              <>
                <h1>Hello, React and Firebase integration.</h1>
                {/* <button onClick={putData}>Put data</button> */}
                <button onClick={signup}>Sign Up</button>
                <SignUp />
                <SignIn />
                <FirebaseProvider>
                  <ProperFbCnt />
                </FirebaseProvider>
              </>
            );
          }
        });
      }, []);

  return (
    <>
      <h1>Hello, React and Firebase integration.</h1>
      {/* <button onClick={putData}>Put data</button> */}
      <button onClick={signup}>Sign Up</button>
      <SignUp />
      <SignIn />
      <FirebaseProvider>
        <ProperFbCnt />
      </FirebaseProvider>
    </>
  );
};
