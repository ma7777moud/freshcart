import axios from "axios";
import { useFormik } from "formik"
import { useParams } from "react-router-dom"


export default function ShipingDetails() {
  let { id } = useParams()
      let headerData = {
        headers: {
            token: localStorage.getItem('UserToken')
        }
    }
  let shipingFormik = useFormik({
    initialValues: {
      phone: "",
      details: "",
      city: "",
    },
    onSubmit: checkOut
  })
  function checkOut(values) {
    let data ={
    shippingAddress:values
    }
    axios.post(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${id}?url=http://localhost:3000`,data,headerData)
    .then((req)=>{
      window.open(req.data.session.url,"_self")
      console.log(req.data.session.url);
      
    })
    .catch((err)=>{
      console.log(err);
      
  })
}
  return <>
    <div className="w-7/12 mx-auto my-5">
      <h1>ShipingDetails</h1>
      <form onSubmit={shipingFormik.handleSubmit}>
        <div className="relative z-0 w-full mb-5 group">
          <input onChange={shipingFormik.handleChange} onBlur={shipingFormik.handleBlur} value={shipingFormik.values.phone} type="tel" phone="phone" id="phone" className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
          <label htmlFor="phone" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Enter Your Phone</label>
        </div>
        <div className="relative z-0 w-full mb-5 group">
          <input onChange={shipingFormik.handleChange} onBlur={shipingFormik.handleBlur} value={shipingFormik.values.details} type="text" phone="phone" id="details" className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
          <label htmlFor="details" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Enter Your Details</label>
        </div>
        <div className="relative z-0 w-full mb-5 group">
          <input onChange={shipingFormik.handleChange} onBlur={shipingFormik.handleBlur} value={shipingFormik.values.city} type="text" phone="phone" id="city" className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=" " required />
          <label htmlFor="city" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Enter Your City</label>
        </div>
        <button className="btn my-2">Pay</button>
      </form>
    </div>



  </>
}
