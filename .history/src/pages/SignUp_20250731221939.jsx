import { useState } from 'react';
import { getAuth, createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';

import { app } from '../utils/firebase';

export const SignUp = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const auth = getAuth(app);

  const provider=new GoogleAuthProvider();
  const signInGoogle=()=>{
    signInWithPopup(auth,provider)
  }
  const getIn = () => {
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        console.log("Success:", userCredential);
        alert("User registered successfully!");
        setEmail('');
        setPassword('');
      })
      .catch((error) => {
        console.error("Error:", error.message);
        alert(error.message);
      });
  };

  return (
    <>
      <br />
      <h1>Sign Up</h1>
      <br />
      Email: <input
        type="email"
        placeholder='Enter Your Email'
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      /> <br />
      Password: <input
        type="password"
        placeholder='Enter Your Password'
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      /> <br />
      <button onClick={getIn}>Submit</button>
      <button onClick={signInGoogle}>Goolge SignIn</button>
    </>
  );
};
