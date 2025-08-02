import { createContext } from "react";

export const FirebaseContext=createContext(null);

export const FirebaseProvider=(props)=>{
    <FirebaseContext.Provider>
        {prop}
    </FirebaseContext.Provider>
}
