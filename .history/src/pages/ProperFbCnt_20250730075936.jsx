import {useState} from 'react'
import { useFirebase } from '../context/FirebaseContext'
import 
export const ProperFbCnt=()=>{
    return(
        <>
            <input type="email" placeholder="Enter Your Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
            <input type="password" placeholder="Enter Your Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        </>
    )
}