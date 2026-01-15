import { useState, createContext, useEffect } from "react";
import axios from "axios";
import "./style.css"
import { Navigate } from "react-router-dom";



export const authContext = createContext({})

const AuthProvider = (props) => {

    const [user, setUser] = useState()
    const [loading, setLoading] = useState(true)



    async function getUser() {

        try {
            const result = await axios.get("http://localhost:8000/api/auth/me", { withCredentials: true })
            setUser(result.data)
            setLoading(false)
        }
        catch (error) {
            setUser(null)
            setLoading(false)
        }
    }


    useEffect(() => {
        getUser()
    }, [])



    return (
        <authContext.Provider value={{ user, setUser }}>
            {props.children}
        </authContext.Provider>
    )
}

export default AuthProvider
