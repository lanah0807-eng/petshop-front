import { Link } from "react-router-dom"
import "./style.css"
import { useContext } from "react"
import { authContext } from "./AuthContext"
import axios from "axios"
import { Modal, Box } from "@mui/material"


const Navigation = () => {

    const { user, setUser } = useContext(authContext)

    const Logout = async (props) => {
        await axios.post("http://localhost:8000/api/auth/logout", {}, { withCredentials: true });
        setUser(null);

        return (
            <Modal>
                <Box className="myBox">
                    <h2> You're now logged out</h2>
                    <button>Close</button>
                </Box>
            </Modal>
        )
    };


    return (<>
        <nav className="navbar">
            {user?.firstname && <h4> Hello {user?.firstname} :)</h4>}
            <div className="nav-group">
                {user?.is_admin && <Link to="/" className="nav-btn nav-btn--neutral"> all products </Link>}
                {user?.is_admin && <Link to="/create" className="nav-btn nav-btn--neutral"> create product</Link>}
            </div>
            <div className="nav-group">
                {!user && <Link to="/signup" className="nav-btn nav-btn--success">sign up</Link>}
                {!user && <Link to="/login" className="nav-btn nav-btn--success">log in</Link>}
            </div>
            <div className="nav-group nav-logout">
                <div className="nav-profile-wrapper">
                    {user?.profile_image && <img className="nav-profile-img" src={user.profile_image} />}
                </div>
                {user && <Link to={"/login"} className="nav-btn nav-btn--danger" onClick={Logout}>log out</Link>}
            </div>
        </nav>
    </>)
}

export default Navigation