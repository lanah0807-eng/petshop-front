import { useContext } from "react"
import { authContext } from "./AuthContext"
import { Navigate, replace } from "react-router-dom"


const AuthGuard = (props) => {


    const {user, loading} = useContext(authContext)

    if(loading){
        return <h1>Loading...</h1>
    }

    if(!user){
        return <Navigate to="/login" replace />
    }
    return props.children 
}

export default AuthGuard