import './App.css';
import { getDatabase,ref,set } from "firebase/database";
import {app} from "./utils/firebase"
const db=getDatabase(app)
export const App=()=>{
  const putData=()=>{
    set(ref(db,'users/piyush'))
  }
  return(
    <h1>Hello, React and firebase integration.</h1>
  )
}