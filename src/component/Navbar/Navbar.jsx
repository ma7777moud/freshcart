import React, { useContext } from 'react'
import style from './Navbar.module.css'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import logo from '../../assets/images/logo.svg'
import { UserContext } from '../Context/UserContext';
import { CartContext } from '../Context/CartContextProvider';
export default function Navbar() {

let {cartItemData}=useContext(CartContext)

  let {UserToken,setUserToken}=useContext(UserContext);
  let navigate=useNavigate();

  function LogOut(){
    localStorage.removeItem('UserToken');
    setUserToken(null);
    navigate('/login')
  }

  return <>

<header className="fixed bg-gray-300 inset-x-0 top-0 z-50">
  <nav aria-label="Global" className="flex items-center justify-between px-6 py-3 lg:px-8">
    <div className="flex me-3">
      <NavLink to={'/'} className="">
        <img src={logo} alt="logo freshcart" className="w-32 " />
      </NavLink>
    </div>
    <div className="flex lg:hidden">
      <button type="button" command="show-modal" commandfor="mobile-menu" className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700">
        <span className="sr-only">Open main menu</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" data-slot="icon" aria-hidden="true" className="size-6">
          <path d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
    {UserToken&& <div className="hidden lg:flex  lg:gap-x-6">
      <NavLink to={'/'} className="text-sm/6 hover-color font-semibold text-gray-900">Home</NavLink>
      <NavLink to={'products'} className="text-sm/6 hover-color font-semibold text-gray-900">Products</NavLink>
      <NavLink to={'categories'} className="text-sm/6 hover-color font-semibold text-gray-900">Categories</NavLink>
      <NavLink to={'prands'} className="text-sm/6 hover-color font-semibold text-gray-900">Prands</NavLink>
      <NavLink to={'cart'} className="text-sm/6 hover-color font-semibold text-gray-900">Cart</NavLink>
    </div>}
    <div className="hidden lg:flex space-x-4 lg:flex-1 lg:justify-end">
      {UserToken?
      
     <>
      <div className='flex space-x-5 items-center list-none'>
        <a href=""><i className="fa-brands fa-facebook"></i></a>
        <a href=""><i className="fa-brands fa-twitter"></i></a>
        <a href=""><i className="fa-brands fa-instagram"></i></a>
        <a href=""><i className="fa-brands fa-linkedin"></i></a>
        <Link to={"/cart"} className='text-color relative cursor-pointer'>
          <i className="fa-solid fa-cart-plus "></i>
          <span className='absolute top-0 bottom-0 -translate-y-3 translate-x-1'>{cartItemData}</span>
        </Link>
        <span onClick={()=>LogOut()} className="text-sm/6 cursor-pointer font-semibold hover-color  text-gray-900">Log Out </span>
        </div></>:
      <>
      <NavLink to={'login'} className="text-sm/6 hover-color font-semibold text-gray-900">Log in <span aria-hidden="true">→</span></NavLink>
      <NavLink to={'register'} className="text-sm/6 hover-color font-semibold text-gray-900">Rigister</NavLink></>}

    </div>
  </nav>
  <el-dialog>
    <dialog id="mobile-menu" className="backdrop:bg-transparent lg:hidden">
      <div tabIndex={0} className="fixed inset-0 bg-gray-300 focus:outline-none">
        <el-dialog-panel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
          <div className="flex items-center justify-between">
            <NavLink to={'home'} className="-m-1.5 p-1.5">
              <img src={logo} alt="logo freshcart"  className="h-8 w-auto" />
            </NavLink>
            <button type="button"  command="close" commandfor="mobile-menu"  className="-m-2.5 rounded-md p-2.5 text-gray-700">
              <span className="sr-only">Close menu</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" data-slot="icon" aria-hidden="true" className="size-6">
                <path d="M6 18 18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-500/10">
              <div className="space-y-2 py-6">
                <NavLink to={'/'} className="-mx-3 block hover-color rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">Home</NavLink>
                <NavLink to={'products'} className="-mx-3 hover-color block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">Products</NavLink>
                <NavLink to={'categories'} className="-mx-3 hover-color block rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">Categories</NavLink>
                <NavLink to={'prands'} className="-mx-3 block hover-color rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">Prands</NavLink>
                <NavLink to={'cart'} className="-mx-3 block hover-color rounded-lg px-3 py-2 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">Cart</NavLink>

              </div>
              <div className="py-6">
                <NavLink to={'login'} className="-mx-3 block hover-color rounded-lg px-3 py-2.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">Log in</NavLink>
                <NavLink to={'register'} className="-mx-3 block hover-color rounded-lg px-3 py-2.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">Rigister</NavLink>
                <span className="-mx-3 block rounded-lg hover-color px-3 py-2.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">Log Out</span>
              </div>
            </div>
          </div>
        </el-dialog-panel>
      </div>
    </dialog>
  </el-dialog>
</header>

  </>
}
