import "./style.css"
import axios from "axios"
import { useContext, useState } from "react"
import { authContext } from "./AuthContext"

const ProductItem =(props) => {

    const productItem = props.product || {}

    const {user} = useContext(authContext)

    const DeleteItem = async() =>{
        try{
            const result = await axios.delete(`http://localhost:8000/api/products/${productItem.id}`)
            props.onDelete();
        }
        catch (error) {
            console.error("Error deleting product", error);
        }
    }

    // const AddProductToCart = async() => {

    //     console.log("adding to cart")
    // }


    return <>
    <div className="productCard">
        <img className="productImg details" src={productItem.image} />
        <h3 className="details">{productItem.name}</h3>
        <h4 className="details">price: {productItem.price} $</h4>
        {productItem?.description && <p className="details">{productItem.description}</p>}
        {
            user?.is_admin &&
            <button className="btnSmall danger" onClick={DeleteItem}> delete </button>
        }
        {        
        user?.is_admin &&
        <button className="btnSmall" onClick={() => props.onEdit(productItem)}> edit </button>
        }
        {/* {        
        user?.is_admin !== true  &&
        <button className="btnSmall" onClick={AddProductToCart}> add product </button>
        }         */}
        </div>    
    </>
}

export default ProductItem