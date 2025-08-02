import { createContext } from "react";

export const FirebaseContext=createContext(null);

export const FirebaseProvider=()=>{
    <FirebaseContext.Provider>
        {}
    </FirebaseContext.Provider>
}
