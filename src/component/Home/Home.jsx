import axios from "axios";
import { useContext, useState } from "react";
import MainSlider from "../MainSlider/MainSlider";
import CategorySlider from "../CategorySlider/CategorySlider";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { CartContext } from "../Context/CartContextProvider";
import toast, { Toaster } from "react-hot-toast";


export default function Home() {
 let {addUserCart,setCrtItemData} = useContext(CartContext)
  let [page,setPage]=useState('1')
  function getAllProducts(){
    return axios.get(`https://ecommerce.routemisr.com/api/v1/products?limit=20&page=${page}`)
  }
  let {data,isLoading,isError}=useQuery({
    queryKey:["products",page],
    queryFn:getAllProducts,
  })
  
  function getPageNumper(e) {
    let page = e.target.getAttribute("page");
    setPage(page);
  }
  if(isError){
    return <h2 className="text-blue-700">errore.response.data.message</h2>
  }
  function addCart(id){
    addUserCart(id)
    .then((req)=>{
      console.log(req);
      setCrtItemData(req.data.numOfCartItems)
      toast.success(req.data.message)
    })
    .catch((err)=>{
      console.log(err);
      toast.error(err.response.data.message)
      
    })
  }
  
  return (
   <>
   <Toaster/>
   {isLoading?<div className="flex bg-black justify-center items-center h-screen">
    <span className="loader"></span>
   </div>:  <div className="w-10/12 my-6 mx-auto ">
   <MainSlider/>
   <CategorySlider/>
      <div className="flex flex-wrap">
        {data?.data?.data?.map((product) => {
          let { _id, title, imageCover, price, category, ratingsAverage } = product
          let { name } = category
          return <div key={_id} className="lg:w-2/12 md:w-3/12 sm:w-6/12 w-full px-3 mb-3 ">
              <div className="item group overflow-hidden hover:border hover:border-blue-700 p-2">
                  <Link to={`/productDetails/${_id}`}>
                                <img src={imageCover} alt={title} className="w-full" />
              <h5 className="text-color">{name}</h5>
              <h2 className="">{title.split(" ").slice(0, 2).join(" ")}</h2>
              <div className="flex justify-between">
                <span>{price}EGP</span>
                <span><i className="fa-solid fa-star text-color">{ratingsAverage}</i></span>
              </div>
            </Link>
             <button onClick={()=>addCart(_id)} className="btn duration-500 translate-y-20 group-hover:translate-y-0">Add To Cart</button>
            </div>
          </div>
        })}
      </div>
      <nav aria-label="Page navigation example" className="my-6">
        <ul className="flex justify-center items-center gap-2">

          {/* Previous */}
          <li>
            <a
              href="#"
              className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-400 text-gray-600 hover:bg-gray-200 transition"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="m15 19-7-7 7-7" />
              </svg>
            </a>
          </li>

          {/* Page Numbers */}
          {new Array (data?.data?.metadata?.numberOfPages)
          .fill("")
          .map((el,i) => (
            <li onClick={getPageNumper} key={i}>
              <a
                page={i+1}
                className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-400 text-gray-700 hover:bg-blue-600 hover:text-white transition"
              >
                {i+1}
                {el}
              </a>
            </li>
          ))}

          {/* Next */}
          <li>
            <a
              href="#"
              className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-400 text-gray-600 hover:bg-gray-200 transition"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="m9 5 7 7-7 7" />
              </svg>
            </a>
          </li>
        </ul>
      </nav>
    </div>}
   </>
  )
}

