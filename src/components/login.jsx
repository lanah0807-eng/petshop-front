import { useContext, useState } from "react"
import axios from "axios"
import "./style.css"
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import { authContext } from "./AuthContext";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";


const Login = () => {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const [errors, setErrors] = useState({})

    const [showModal, setShowModal] = useState(false)

    const { user, setUser } = useContext(authContext)

    const [error, setError] = useState("")

    const [showError, setShowError] = useState(false)



    const navigate = useNavigate()

    const validate = () => {
        let isFormValid = true;
        if (email === "") {
            isFormValid = false;
            setErrors({ ...errors, email: "email is required" })
        }

        return isFormValid
    }


    const sendData = async (event) => {
        event.preventDefault()
        const isFormValid = validate()
        if (!isFormValid) {
            return
        }
        else {

            try {

                const result = await axios.post(
                    'http://localhost:8000/api/auth/login',
                    { email: email, password: password },
                    { withCredentials: true }
                )

                setUser(result.data)
                setShowModal(true)
                setError("")

            } catch (err) {

                if (err.response && err.response.status === 401) {
                    setError("Email or password are incorrect")
                    setShowError(true)
                } else {
                    setError("Something went wrong, try again")
                    setShowError(true)
                }

            }
        }
    }



    return (
        <>
            {error &&
                <Modal open={showError} onClose={() => setShowError(false)}>
                    <Box className="myBox">
                        <h3 style={{color : "#930007b4"}}>email or password are incorrect</h3>
                        <button onClick={() => setShowError(false)}> close </button>
                    </Box>
                </Modal>}

            <Modal open={showModal} onClose={() => setShowModal(false)}>
                <Box className="myBox">
                    <h2>Welcome 🎉</h2>
                    <p>You're now logged in</p>
                    <Link to="/" onClick={() => setShowModal(false)}> close </Link>
                </Box>
            </Modal>
            <div className="page">
                <div className="logincard">
                    <h1 className="title">Log in </h1>
                    <p className="subtitle">Fill in your details to log in</p>

                    <form className="form" onSubmit={sendData}>
                        <input className="input" value={email} onChange={(event) => setEmail(event.target.value)} type="text" placeholder="email" />
                        <input className="input" value={password} onChange={(event) => setPassword(event.target.value)} type="text" placeholder="password" />
                        <button className="btn" type="submit"> Submit </button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Login