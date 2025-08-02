import { createContext } from "react";
import { getcreateUserWithEmailAndPasswordAuth,  } from 'firebase/auth';
import { app } from '../utils/firebase';

const FirebaseContext=createContext(null);
const firebaseAuth=getAuth(app);
const pushIn=()=>{

}

export const FirebaseProvider=(props)=>{
    <FirebaseContext.Provider>
        {props.children}
    </FirebaseContext.Provider>
}
