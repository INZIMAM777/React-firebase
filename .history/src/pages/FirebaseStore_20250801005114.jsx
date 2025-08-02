import {getFirestore,collection,addDoc,doc, getDoc, where, getDocs, updateDoc} from 'firebase/firestore'
import { app } from '../utils/firebase'
import { query } from 'firebase/database'
export const FirebaseStore=()=>{
    const firebase=getFirestore(app)
    const addData=async()=>{
        const result=await addDoc(collection(firebase,'car'),{
            name:'bmw',
            model:'s20',
            isFast:true,
            speed:250,
        })
        console.log(result)
    }

    const addSubData=async()=>{
        const result=await addDoc(collection(firebase,'user/scpuOLV8872b1WEsdXer/purchases'),{
            name:'pen',
            quantity:2,
            price:20,
            isWrite:true
        })
        console.log(result)
    }

    const getDataFire=async()=>{
        const ref=doc(firebase,'user','scpuOLV8872b1WEsdXer')
        const snap=await getDoc(ref);
        console.log(snap._document.data.value.mapValue.fields);
    }

    const getDatasFire=async()=>{
        const collectData=collection(firebase,'user');
        const q=query(collectData,where('isMale','==',true))
        const snap=await getDocs(q);
        snap.forEach((data)=>console.log(data._document.data.value.mapValue.fields))
    }

    const updateFire=async()=>{
        const dcmnt=doc(firebase,'user','lCURLvqESJy6hQws0IIS');
        await updateDoc(dcmnt,{
            isMale:false
        })
    }


    return(<>
        <br /><br />
        <h1>Add Data in Firestore</h1>
        <button onClick={addData}>Add Data</button>
        <button onClick={addSubData}>Add SubData</button>
        <button onClick={getDataFire}>Get Data</button>
        <button onClick={getDatasFire}>Get Data's</button>
        <button onClick={getDatasFire}>Get Data's</button>
        <br />
    </>)
}