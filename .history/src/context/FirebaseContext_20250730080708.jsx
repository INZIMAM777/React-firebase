// correct way to connect firebase
import { useFirebase } from 'react';
import { createContext, useContext } from "react";
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';
import {getDatabase,set,ref} from 'firebase/database'
import { app } from '../utils/firebase';

const FirebaseContext=createContext(null);
export const useFirebase=()=>useContext(FirebaseContext)
const firebaseAuth=getAuth(app);
const firebaseData=getDatabase(app);
const pushIn=(email,password)=>{
    return createUserWithEmailAndPassword(firebaseAuth,email,password)
}

const putData=(key,data)=>{set(ref(firebaseData,key),data)}
export const FirebaseProvider=(props)=>{
    <FirebaseContext.Provider value={{pushIn,putData}}>
        {props.children}
    </FirebaseContext.Provider>
}
