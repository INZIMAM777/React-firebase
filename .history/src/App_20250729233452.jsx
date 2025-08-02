import './App.css';
import { getDatabase,ref,set } from "firebase/database";
import {app} from "./utils/firebase"
const db=getDatabase()
export const App=()=>{
  return(
    <h1>Hello, React and firebase integration.</h1>
  )
}