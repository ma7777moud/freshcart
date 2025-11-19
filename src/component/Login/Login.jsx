import React, { useContext } from 'react'
import style from './Login.module.css'
import { useFormik } from 'formik'
import * as yup from 'yup';
import axios from'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../Context/UserContext';

export default function Login() {
  let[apierror,setApierror]=useState(null);
  let[loading,setLoading]=useState(false);
    let {setUserToken}=useContext(UserContext);
  let navigate=useNavigate();

   async function Login (values) {
      try{
        setLoading(true);
        let {data}=await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signin`,values)
       console.log(data);
       localStorage.setItem('UserToken',data.token)
       setUserToken(data.token)
       navigate('/')
      }catch(err){
        console.log(err.response.data.message);
        setApierror(err.response.data.message);
        setLoading(false)
      }
    }


    let validyup=yup.object().shape({
      email:yup.string().required('email is reqired').email('Enter valid email'),
      password:yup.string().required('password is reqired').matches( /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/),
    })

  const Loginform = useFormik({
    initialValues:{
      email:"",
      password:"",
    },
    validationSchema:validyup,
    onSubmit:Login
  })
  return <>
  <form onSubmit={Loginform.handleSubmit} className="md:w-1/2  mx-auto mt-5 p-10">
   {apierror && 
  <div className='mb-3 py-3 px-2 bg-blue-800 rounded-lg text-sm text-white'>
    {apierror}
  </div>
}
  <div className="relative z-0 w-full mb-5 group">
    <input onChange={Loginform.handleChange} onBlur={Loginform.handleBlur} value={Loginform.values.email} type="email" name="email" id="email" className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
    <label htmlFor="email" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Enter Your Email</label>
  </div>
  {Loginform.touched.email && Loginform.errors.email && 
  <div className='mb-3 py-3 px-2 bg-blue-800 rounded-lg text-sm text-white'>
    {Loginform.errors.email}
  </div>
}
  <div className="relative z-0 w-full mb-5 group">
    <input onChange={Loginform.handleChange} onBlur={Loginform.handleBlur} value={Loginform.values.password} type="password" name="password" id="password" className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
    <label htmlFor="password" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Enter Your Password</label>
  </div>
  {Loginform.touched.password && Loginform.errors.password && 
  <div className='mb-3 py-3 px-2 bg-blue-800 rounded-lg text-sm text-white'>
    {Loginform.errors.password}
  </div>
}

{loading?<button type="button" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
    <i class="fa-solid fa-spinner"></i>
  </button>: <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Login</button>
  } 
</form>
  </>
}

