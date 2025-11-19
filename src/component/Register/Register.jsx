import React, { useContext } from 'react'
import style from './Register.module.css'
import { useFormik } from 'formik'
import * as yup from 'yup';
import axios from'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../Context/UserContext';

export default function Register() {
  let[apierror,setApierror]=useState(null);
  let[loading,setLoading]=useState(false);
  let {setUserToken}=useContext(UserContext)
  
  
  let navigate=useNavigate();

   async function register (values) {
      try{
        setLoading(true);
        let {data}=await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signup`,values)
       console.log(data);
       localStorage.setItem('usertoken',data.token)
       setUserToken(data.token)
       navigate('/')
      }catch(err){
        console.log(err.response.data.message);
        setApierror(err.response.data.message);
        setLoading(false)
      }
    }


    let validyup=yup.object().shape({
      name:yup.string().required('name is reqired').min(3,'Min char 3').max(15,'Max char 15'),
      email:yup.string().required('email is reqired').email('Enter valid email'),
      password:yup.string().required('password is reqired').matches( /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/),
      rePassword:yup.string().required('rePassword is reqired').oneOf([yup.ref('password')]),
      phone:yup.string().required('phone is reqired').matches( /^(?:\+?2)?(010|011|012|015)[0-9]{8}$/),
    })

  const registerform = useFormik({
    initialValues:{
      name:"",
      email:"",
      password:"",
      rePassword:"",
      phone:"",
    },
    validationSchema:validyup,
    onSubmit:register
  })
  return <>
  <form onSubmit={registerform.handleSubmit} className="md:w-1/2  mx-auto mt-5 p-10">
   {apierror && 
  <div className='mb-3 py-3 px-2 bg-blue-800 rounded-lg text-sm text-white'>
    {apierror}
  </div>
}
  <div className="relative z-0 w-full mb-5 group">
    <input onChange={registerform.handleChange} onBlur={registerform.handleBlur}  value={registerform.values.name} type="text" name="name" id="name" className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
    <label htmlFor="name" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Enter Your Name</label>
  </div>
  {registerform.touched.name && registerform.errors.name && 
  <div className='mb-3 py-3 px-2 bg-blue-800 rounded-lg text-sm text-white'>
    {registerform.errors.name}
  </div>
}
  <div className="relative z-0 w-full mb-5 group">
    <input onChange={registerform.handleChange} onBlur={registerform.handleBlur} value={registerform.values.email} type="email" name="email" id="email" className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
    <label htmlFor="email" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Enter Your Email</label>
  </div>
  {registerform.touched.email && registerform.errors.email && 
  <div className='mb-3 py-3 px-2 bg-blue-800 rounded-lg text-sm text-white'>
    {registerform.errors.email}
  </div>
}
  <div className="relative z-0 w-full mb-5 group">
    <input onChange={registerform.handleChange} onBlur={registerform.handleBlur} value={registerform.values.password} type="password" name="password" id="password" className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
    <label htmlFor="password" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Enter Your Password</label>
  </div>
  {registerform.touched.password && registerform.errors.password && 
  <div className='mb-3 py-3 px-2 bg-blue-800 rounded-lg text-sm text-white'>
    {registerform.errors.password}
  </div>
}
  <div className="relative z-0 w-full mb-5 group">
    <input onChange={registerform.handleChange} onBlur={registerform.handleBlur} value={registerform.values.rePassword} type="password" name="rePassword" id="rePassword" className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
    <label htmlFor="rePassword" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Enter Your rePassword</label>
  </div>
  {registerform.touched.rePassword && registerform.errors.rePassword && 
  <div className='mb-3 py-3 px-2 bg-blue-800 rounded-lg text-sm text-white'>
    {registerform.errors.rePassword}
  </div>
}
  <div className="relative z-0 w-full mb-5 group">
    <input onChange={registerform.handleChange} onBlur={registerform.handleBlur} value={registerform.values.phone} type="text" name="phone" id="phone" className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
    <label htmlFor="phone" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Enter Your Phone</label>
  </div>
  {registerform.touched.phone && registerform.errors.phone && 
  <div className='mb-3 py-3 px-2 bg-blue-800 rounded-lg text-sm text-white'>
    {registerform.errors.phone}
  </div>
}
{loading?<button type="button" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
    <i class="fa-solid fa-spinner"></i>
  </button>: <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Register</button>
  } 
</form>
  </>
}

