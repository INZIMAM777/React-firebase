import { createContext } from "react";
import 

const FirebaseContext=createContext(null);

export const FirebaseProvider=(props)=>{
    <FirebaseContext.Provider>
        {props.children}
    </FirebaseContext.Provider>
}
