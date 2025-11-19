import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { CartContext } from '../Context/CartContextProvider';
import toast, { Toaster } from 'react-hot-toast';

export default function ProductDetails() {
    let {addUserCart,setCrtItemData}=useContext(CartContext)
    let {id}=useParams()
    console.log(id);
    function getProductDetails(id){
        return axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
    }
    let {isLoading,data}= useQuery({
        queryKey:["productDetails",id],
        queryFn:()=>getProductDetails(id),
    })

    function getDetailsImg(e){
      let imgSrc =e.target.getAttribute("src");
      document.getElementById("myImg").setAttribute("src",imgSrc);
    }
    let details=data?.data?.data;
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
   </div>:<div  className='w-10/12 mx-auto my-5'>
        <div className='flex justify-between items-center'>
            <div className='w-3/12 '>
            <img src={details?.imageCover} id='myImg' className='w-full' alt='' />
            <div className='flex m-4 '>
                {details?.images.map((image,i)=>{
                    return <div key={i}>
                        <img onClick={getDetailsImg} src={image} alt="" />
                    </div>
                })}
            </div>
            </div>
            <div className='w-8/12'>
            <h2>{details?.title}</h2>
            <p className='my-4'>{details?.description}</p>
            <div className="flex justify-between">
            <span>{details?.price}EGP</span>
            <span><i className="fa-solid fa-star text-color">{details?.ratingsAverage}</i></span>
            </div>
            <button onClick={()=>addCart(id)} className="btn">Add To Cart</button>
            </div>
        </div>
    </div>}
    </>
  )
}
