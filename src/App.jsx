
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './component/Layout/Layout'
import Home from './component/Home/Home'
import Product from './component/Product/Product'
import Cart from './component/Cart/Cart'
import Categories from './component/Categories/Categories'
import Forgetoassword from './component/Forgetoassword/Forgetoassword'
import Login from './component/Login/Login'
import Notfound from './component/Notfound/Notfound'
import Prands from './component/Prands/Prands'
import Register from './component/Register/Register'
import UserContextProvider from './component/Context/UserContext'
import ProtectedRoute from './component/ProtectedRoute/ProtectedRoute'
import ProductDetails from './component/ProductDetails/ProductDetails'
import {QueryClient,QueryClientProvider} from '@tanstack/react-query'
import { ReactQueryDevtools }from '@tanstack/react-query-devtools/production'
import CartContextProvider from './component/Context/CartContextProvider'
import ShipingDetails from './component/ShipingDetails/ShipingDetails'


let client =new QueryClient();
const routers = createBrowserRouter([{
  path:'',element:<Layout/>,
  children:[
    {path:"register",element:<Register/>},
    {path:"login",element:<Login/>},
    {index:true,element:<ProtectedRoute><Home/></ProtectedRoute>},
    {path:"products",element:<ProtectedRoute><Product/></ProtectedRoute>},
    {path:"cart",element:<ProtectedRoute><Cart/></ProtectedRoute>},
    {path:"productDetails/:id",element:<ProtectedRoute><ProductDetails/></ProtectedRoute>},
    {path:"categories",element:<ProtectedRoute><Categories/></ProtectedRoute>},
    {path:"ShipingDetails/:id",element:<ProtectedRoute><ShipingDetails/></ProtectedRoute>},
    {path:"forgetpassword",element:<ProtectedRoute><Forgetoassword/></ProtectedRoute>},
    {path:"*",element:<Notfound/>},
    {path:"prands",element:<ProtectedRoute><Prands/></ProtectedRoute>},
]
}])

function App(){



return<>

<QueryClientProvider client={client}>
  <ReactQueryDevtools></ReactQueryDevtools>
  <UserContextProvider>
  <CartContextProvider>
    <RouterProvider router={routers}></RouterProvider>
  </CartContextProvider>
</UserContextProvider>
</QueryClientProvider>

</>
}
export default App
