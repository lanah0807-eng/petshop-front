import { useState } from "react"
import axios from "axios"
import "./style.css"
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";


const Signup = () => {

    const [firstName, setFirstname] = useState("")
    const [lastName, setLastName] = useState("")
    const [phone, setPhone] = useState("")
    const [email, setEmail] = useState("")
    const [address, setAddress] = useState("")
    const [gender, setGender] = useState("")
    const [password, setPassword] = useState("")
    const [profileImage, setProfileImage] = useState("")

    const [errors, setErrors] = useState({})

    const [showModal, setShowModal] = useState(false)

    const validate = () => {
        let isFormValid = true;
        if (firstName === "") {
            isFormValid = false;
            setErrors({ ...errors, firstName: "name is required" })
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
            await axios.post("http://localhost:8000/api/auth/signup",
                { firstname: firstName, lastname: lastName, phone: phone, email: email, address: address, gender: gender, password: password, profile_image: profileImage }
            )
            setShowModal(true)
        }
    }

    const handleFileChange = async (event) => {
        const file = event.target.files[0]
        const filesFormData = new FormData();
        filesFormData.append("image_file", file)
        const result = await axios.post("http://localhost:8000/api/auth/upload-image", filesFormData)
        const url = result.data
        setProfileImage(url)
    }


    return (
        <>
            <Modal open={showModal} onClose={() => setShowModal(false)}>
                <Box className="myBox">
                    <h2>Welcome 🎉</h2>
                    <p>You're now signed in</p>
                    <button onClick={() => setShowModal(false)}>Close</button>
                </Box>
            </Modal>

            <div className="page">
                <div className="card">
                    <h1 className="title">Create account</h1>
                    <p className="subtitle">Fill in your details to sign up</p>
                    <form className="form" onSubmit={sendData}>
                        <div className="grid">
                            <input className="input" value={firstName} onChange={(event) => setFirstname(event.target.value)} type="text" placeholder="first name" />
                            <input className="input" value={lastName} onChange={(event) => setLastName(event.target.value)} type="text" placeholder="last name" />
                        </div>
                        <input className="input" value={phone} onChange={(event) => setPhone(event.target.value)} type="text" placeholder="phone" />
                        <input className="input" value={email} onChange={(event) => setEmail(event.target.value)} type="text" placeholder="email" />
                        <input className="input" value={address} onChange={(event) => setAddress(event.target.value)} type="text" placeholder="address" />
                        <input className="input" value={gender} onChange={(event) => setGender(event.target.value)} type="text" placeholder="gender" />
                        <input className="input" value={password} onChange={(event) => setPassword(event.target.value)} type="text" placeholder="password" />
                        <input className="input" type="file" onChange={handleFileChange} placeholder="image" />
                        <button className="btn" type="submit" > Submit </button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Signup