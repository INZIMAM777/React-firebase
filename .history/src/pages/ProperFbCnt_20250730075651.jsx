export const ProperFbCnt=()=>{
    return(
        <>
            <input type="email" placeholder="Enter Your Email" value={email} onChange={sendSignInLinkToEmail()} />
            <input type="password" placeholder="Enter Your Password" value={password} />
        </>
    )
}