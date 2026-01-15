import { useEffect, useState } from "react"
import axios from "axios"
import "./style.css"
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";


const CreateProduct = (props) => {

    const product = props.product || {};

    const [name, setName] = useState(product.name)
    const [price, setPrice] = useState(product.price)
    const [description, setDescription] = useState(product.description)
    const [category, setCategory] = useState("")
    const [quantity, setQuantity] = useState(product.quantity)
    const [image, setImage] = useState(product.image)

    const [categories, setCategories] = useState([])

    const [showModal, setShowModal] = useState(false)


    useEffect(() => {
        async function getCategories() {
            const result = await axios.get("http://localhost:8000/api/categories")
            const categories = result.data;
            setCategories(categories)
        }
        getCategories()
    }, [])

    const sendData = async (event) => {
        event.preventDefault()
        if (product.id) {
            await axios.put(`http://localhost:8000/api/products/${product.id}`,
                { name: name, price: price, description: description, category_id: category, quantity: quantity, image: image }
            )
            props.onEditedSuccess()

        }
        else {
            await axios.post("http://localhost:8000/api/products",
                { name: name, price: price, description: description, category_id: category, quantity: quantity, image: image }
            )
            setShowModal(true)
        }
    
    }

    const handleFileChange = async (event) => {
        const file = event.target.files[0]
        const filesFormData = new FormData();
        filesFormData.append("image_file", file)
        const result = await axios.post("http://localhost:8000/api/products/upload-image", filesFormData)
        const url = result.data
        setImage(url)
    }

    return (
        <>
            <Modal open={showModal} onClose={() => setShowModal(false)}>
                <Box className="myBox">
                    <h2>created product successfully 🎉</h2>
                    <button onClick={() => setShowModal(false)}>Close</button>
                </Box>
            </Modal>
            <div className="page">
                <div className="card">
                    <form className="form" onSubmit={sendData}>
                        <input className="input" value={name} onChange={(event) => setName(event.target.value)} type="text" placeholder="name" />
                        <input className="input" value={price} onChange={(event) => setPrice(event.target.value)} type="number" min={0} placeholder="price" />
                        <input className="input" value={description} onChange={(event) => setDescription(event.target.value)} type="text" placeholder="description" />
                        <select className="input" value={category} onChange={(event) => setCategory(event.target.value)}>
                            <option value="" disabled>Choose category</option>
                            {categories.map(c => <option key={c.id} value={c.id} > {c.name}</option>)}
                        </select>
                        <input className="input" value={quantity} onChange={(event) => setQuantity(event.target.value)} type="number" min={0} placeholder="quantity" />
                        <input className="input" type="file" onChange={handleFileChange} placeholder="image" />
                        <button className="btn" >{product.id ? "edit product" : "add product"}</button>

                    </form>
                </div>
            </div>
        </>
    )
}
export default CreateProduct