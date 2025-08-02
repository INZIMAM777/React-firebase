import {useState} from 'react'
import { useFirebase } from '../context/FirebaseContext'
import { child, get, ref } from 'firebase/database';
export const ProperFbCnt=()=>{
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const firebase=useFirebase();
    const putNewData=()=>{
        firebase.putData('grandFather/father/child',{
            Name:'Inzimam',
            Age:21,
            isMale:true
        })
    }

    const getDataFire=()=>{
        get(child(ref(firebase,'grandFather/father/child'))).then((snapchat)=>{
            console.log(snapchat)
        })  
    }



    return(
        <>
            <br /><h1>Proper Firebase setup</h1><br />
            Email:<input type="email" placeholder="Enter Your Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
            <br />Password:<input type="password" placeholder="Enter Your Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
            <br /><button onClick={()=>{
                firebase.pushIn(email,password);
                firebase.putData('users'+'/'+'inzimam12',{email,password});
                setEmail('');
                setPassword('');
            }}>Post & get</button>

            <button onClick={putNewData}>storeData</button>
            <button onClick={getDataFire}>Get Data</button>
            
        </>
    )
}