import { createContext } from "react";

export const FirebaseContext=createContext(null);

export const FirebaseProvider=(prop)=>{
    <FirebaseContext.Provider>
        {}
    </FirebaseContext.Provider>
}
