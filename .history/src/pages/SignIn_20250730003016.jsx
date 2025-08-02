
export const SignIn=()=>{

    return(
        <>
        Password: <input type="email" value={email} onChange={()=>sendSignInLinkToEmail()}/>
        
        </>
    )
}