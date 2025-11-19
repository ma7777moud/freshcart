import { useContext, useEffect, useState } from "react"
import { CartContext } from "../Context/CartContextProvider"
import toast, { Toaster } from "react-hot-toast"
import { Link } from "react-router-dom"



export default function Cart() {
  let { getUserCart, deleteUserCart, setCrtItemData ,updateUserCart } = useContext(CartContext)
  let [dataOfCart, setDataOfCart] = useState(null)
  let [loading, setLoading] = useState(true)
  useEffect(() => {
    getCartData()
  }, [])
  function getCartData() {
    setLoading(true)
    getUserCart()
      .then((req) => {
        console.log(req.data.data);
        setDataOfCart(req.data.data)
        setLoading(false)

      })
      .catch((err) => {
        console.log(err);
        setLoading(false)

      })

  }
  function removeCartData(id) {
    deleteUserCart(id)
      .then((req) => {
        console.log(req.data.numOfCartItems);
        setCrtItemData(req.data.numOfCartItems);
        setDataOfCart(req.data.data);
       toast.success(req.data.message)

      })
      .catch((err) => {
              toast.error(err.response.data.message)
      })
  }
  function updateCount(id,count){
    updateUserCart(id,count)
    .then((req)=>{
      console.log(req.data);
      setDataOfCart(req.data.data)
    })
    .catch((err)=>{
      console.log(err);
      
    })
  }
  if (loading) {
    return <div className="flex bg-black justify-center items-center h-screen">
      <span className="loader"></span>
    </div>
  }
  return <>
  <Toaster/>
    {dataOfCart?.products.length > 0 ? <div className="w-11/12 mx-auto my-3 bg-gray-300 p-4">
      <h1 className="text-2xl">Shop Cart :</h1>
      <h2 className="text-color text-2xl">Total Cart Price :{dataOfCart.totalCartPrice}EGP</h2>
      <div className="divide-y-2 divide-blue-600">
        {dataOfCart.products.map((item) => {
          return <div key={item._id} className="flex items-center py-3">
            <div className="w-10/12 justify-around flex">
              <div className="w-1/12">
                <img src={item.product.imageCover} className="w-full h-auto" alt="" />
              </div>
              <div className="w-10/12 ">
                <h2>Title :{item.product.title}</h2>
                <h2 className="text-blue-600 py-2">Price :{item.price}</h2>
                <button onClick={() => removeCartData(item.product._id)} className="border text-blue-600 border-blue-600 py-2 px-2 rounded hover:bg-blue-600 hover:text-white">
                  <i className="fa-solid fa-trash px-2"></i>
                  Remove
                </button>
              </div>
            </div>
            <div className="w-2/12">
              <i onClick={()=>updateCount(item.product._id,item.count+1)} className="fa-solid cursor-pointer rounded fa-plus border border-blue-600 p-2"></i>
              <span className="px-2">{item.count}</span>
              <i onClick={()=>updateCount(item.product._id,item.count-1)} className="fa-solid rounded cursor-pointer fa-minus border border-blue-600 p-2"></i>
            </div>
          </div>
        })}
      </div>
      <Link to={"/ShipingDetails/"+dataOfCart._id} className="btn block text-center"><i className="fa-brands fa-cc-amazon-pay"></i>pay</Link>
    </div> :
      <div className="bg-blue-700 text-center">No Dataaaaaaaaaaaaaaaaaaaaaaa</div>
    }
  </>
}
