import { createContext } from "react";

export const FirebaseContext=createContext(null);

export const FirebaseProvider=(Prop)=>{
    <FirebaseContext.Provider>
        {prop}
    </FirebaseContext.Provider>
}
