import React from 'react'
import style from './Prands.module.css'
import UseApi from '../../Hooks/UseApi'

export default function Prands() {
  let {data ,isLoading} =UseApi("brands");
  if(isLoading){
    return <div className="flex bg-black justify-center items-center h-screen">
    <span className="loader"></span>
   </div>
  }
  return <>
   <div className='flex flex-wrap '>
   {data?.data?.data?.map((brand)=>{
        return <div key={brand._id} className='w-3/12'>
            <img src={brand.image} className='w-full h-60 rounded-xl' alt="" />
            <h5 className='text-center'>{brand.name}</h5>
        </div>
     })}
 </div>
  </>
}
