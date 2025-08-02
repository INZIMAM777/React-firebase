import { useState } from 'react';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { app } from '../utils/firebase';

export const SignIn = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const auth = getAuth(app);

  const getIn = () => {
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        console.log("Login successful:", userCredential.user);
        alert("Signed in successfully!");
        setEmail('');
        setPassword('');
      })
      .catch((error) => {
        console.error("Login failed:", error.message);
        alert("Invalid credentials or user not found.");
      });
  };

  return (
    <>
      <br />
      <h1>Sign In</h1>
      <br />
      Email:{" "}
      <input
        type="email"
        placeholder="Enter Your Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />{" "}
      <br />
      Password:{" "}
      <input
        type="password"
        placeholder="Enter Your Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />{" "}
      <br />
      <button onClick={getIn}>Submit</button>
    </>
  );
};
