import { createContext } from "react";
import { app } from '../utils/firebase';

const FirebaseContext=createContext(null);

export const FirebaseProvider=(props)=>{
    <FirebaseContext.Provider>
        {props.children}
    </FirebaseContext.Provider>
}
