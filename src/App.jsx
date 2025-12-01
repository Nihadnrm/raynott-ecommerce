import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import './App.css'
import { Routes,Route } from 'react-router-dom'
import Home from './components/Home'
import ProductList from './components/ProductList'
import ProductDetail from './components/ProductDetail'
import Cart from './components/Cart'
import AdminDash from './components/admin/AdminDash'
import ProductTable from './components/admin/ProductTable'
import ProductForm from './components/admin/ProductForm'
import Users from './components/admin/Users'
import Orders from './components/admin/Orders'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Checkout from './components/Checkout'
import Success from './components/Success'
import MyOrders from './components/MyOrders'
import Auth from './components/Auth'
import ReturnPolicy from './components/ReturnPolicy'
import ScrollToTop from './components/admin/ScrollToTop'

function App() {

  const location=useLocation()

  const hidenavbar=
                 location.pathname.startsWith("/auth")||
                 location.pathname.startsWith("/admin")||
                 location.pathname.startsWith("/adminorders")||
                 location.pathname.startsWith("/addproduct")||
                 location.pathname.startsWith("/adminproductable")||
                 location.pathname.startsWith("/users")
                 


  return (
    <>
    <ScrollToTop/>
   {!hidenavbar && <Navbar />}
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/products' element={<ProductList/>}/>
      <Route path='/productdetail/:id' element={<ProductDetail/>}/>
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/admin' element={<AdminDash/>}/>
      <Route path='/adminproductable' element={<ProductTable/>}/>
      <Route path='/addproduct' element={<ProductForm/>}/>
      <Route path='/users' element={<Users/>}/>
      <Route path='/adminorders' element={<Orders/>}/>
      <Route path='/checkout' element={<Checkout/>}/>
      <Route path='/success' element={<Success/>}/>
      <Route path='/myorders' element={<MyOrders/>}/>
      <Route path='/auth' element={<Auth/>}/>
      <Route path='/returnpolicy' element={<ReturnPolicy/>}/>


    </Routes>
   {!hidenavbar && <Footer />}
     
    </>
  )
}

export default App
