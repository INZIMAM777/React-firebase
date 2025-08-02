import { createContext } from "react";

export const FirebaseContext=createContext(null);

export const FirebaseProvider=(pr)=>{
    <FirebaseContext.Provider>
        {}
    </FirebaseContext.Provider>
}
