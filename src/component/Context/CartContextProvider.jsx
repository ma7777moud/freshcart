import axios from "axios"
import { createContext, useEffect, useState } from "react"



export let CartContext = createContext()
export default function CartContextProvider({ children }) {
    let [cartItemData, setCrtItemData] = useState(null)
    let urlData = "https://ecommerce.routemisr.com/api/v1/cart";
    let headerData = {
        headers: {
            token: localStorage.getItem('UserToken')
        }
    }
    useEffect(() => {

        if (localStorage.getItem("UserToken")) {
            getUserCart()
                .then((req) => {
                    console.log(req.data.numOfCartItems);
                    setCrtItemData(req.data.numOfCartItems)

                })
        }
    }, [])
    function getUserCart() {
        return axios.get(urlData, headerData)
    }
    function addUserCart(id) {
        let data = {
            productId: id
        }
        return axios.post(urlData, data, headerData)
    }
    function updateUserCart(id, count) {
        let data = {
            count: count
        }
        return axios.put(`${urlData}/${id}`, data, headerData)
    }
    function deleteUserCart(id) {
        return axios.delete(`${urlData}/${id}`, headerData)
    }
    function clearUserCart() {
        return axios.delete(urlData, headerData)
    }


    return <>
        <CartContext.Provider value={{ getUserCart, cartItemData, setCrtItemData, addUserCart, deleteUserCart, clearUserCart, updateUserCart }}>{children}</CartContext.Provider>
    </>
}
