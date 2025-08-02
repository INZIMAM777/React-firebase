
export const SignIn=()=>{

    return(
        <>
        Email: <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
        Password: <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
        
        </>
    )
}