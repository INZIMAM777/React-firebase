
export const SignIn=()=>{
    const []

    return(
        <>
        Email: <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
        Password: <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
        
        </>
    )
}