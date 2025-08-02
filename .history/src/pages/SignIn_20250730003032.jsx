
export const SignIn=()=>{

    return(
        <>
        Password: <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
        
        </>
    )
}