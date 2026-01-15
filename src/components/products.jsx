import { useEffect, useState } from "react"
import axios from "axios"
import ProductItem from "./productitem";
import { Modal, Box, Button } from "@mui/material";
import CreateProduct from "./CreateProduct";
import Pagination from "@mui/material/Pagination";
import "./style.css"

const Products = () => {

    const [editedProduct, setEditedProduct] = useState(null)
    const [products, setProducts] = useState([]);
    const [page, setPage] = useState(1)
    const [categories, setCategories] = useState([])
    const [selectedCategory, setSelectedCategory] = useState(null)

    useEffect(() => {
        async function getCategories() {
            const response = await axios.get("http://localhost:8000/api/categories")
            const categories = response.data
            setCategories(categories)
        }
        getCategories()
    }, [])

    async function getProducts() {
        let url = `http://localhost:8000/api/products/?page=${page}`
        if (selectedCategory) {
            url += `&category_id=${selectedCategory}`
            const response = await axios.get(url, { withCredentials: true })
            const filtered = response.data.items.filter(p =>
                String(p.category_id).trim() === String(selectedCategory).trim())
            setProducts(filtered)
        }
        else {
            const response = await axios.get(url, { withCredentials: true })
            setProducts(response.data.items)
        }
    }

    useEffect(() => {
        getProducts()
    }, [page, selectedCategory])


    function handleEditClick(productDetails) {
        setEditedProduct(productDetails);
    }

    function onEditedSuccess() {
        setEditedProduct(null);
        getProducts()
    }

    function handlePageChange(event, page) {
        setPage(page)
    }

    function handleCategoryChange(id) {
        setSelectedCategory(id)
    }

    async function allcategories() {
        let url = `http://localhost:8000/api/products/?page=${page}`
        const response = await axios.get(url, { withCredentials: true })
        setProducts(response.data.items)
    }
    
    








    return <div>
        <div id="cats">
            <button className="catBtn" onClick={allcategories}>
                all
            </button>
            {categories.map(category => (
                <button className="catBtn" key={category.id} onClick={() => handleCategoryChange(category.id)}>
                    {category.name}
                </button>
            ))}
        </div>
        <div className="products-container">
            <Modal
                open={editedProduct}
                onClose={() => setEditedProduct(null)}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description">
                <Box>
                    <CreateProduct product={editedProduct} onEditedSuccess={onEditedSuccess} />
                </Box>
            </Modal>
            {products.map(p => (
                <ProductItem key={p.id} product={p} onEdit={handleEditClick} onDelete={() => setProducts(prev => prev.filter(x => x.id !== p.id))} />
            ))}

            <Pagination page={page} count={10} onChange={handlePageChange} style={{ margin: "auto" }} />
        </div>
    </div>
}

export default Products