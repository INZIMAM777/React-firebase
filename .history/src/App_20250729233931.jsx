import './App.css';
import { getDatabase,ref,set } from "firebase/database";
import {app} from "./utils/firebase"
const db=getDatabase(app)
export const App=()=>{
  const putData=()=>{
    set(ref(db,'users/inzimam'),{
      id:1,
      name:"inzimam",
      age:21,
    })
  }
  return(
    <>
      <h1>Hello, React and firebase integration.</h1>
      <button onClick={putData}>Put data</button>
    </>
    
  )
}