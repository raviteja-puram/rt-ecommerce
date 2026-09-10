import { useState } from 'react'
import './App.css'
import Home from './pages/Home'
import {Routes, Route} from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Checklist from './pages/Checklist'
import OrderSuccess from './pages/OrderSuccess';
import Orders from "./pages/Orders";
import OrderDetails from "./pages/OrderDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App(){

  const [searchTerm , setSearchTerm] = useState("");

  return (
    
    <Routes>
      <Route element = {<MainLayout 
                        searchTerm = {searchTerm}
                        setSearchTerm = {setSearchTerm}
                        />}>
        
        <Route path = "/login" element = {<Login/>}/>
        <Route path = "/register" element = {<Register/>}/>
        <Route path="/order-success" element={<OrderSuccess />}/>
        <Route path="/orders" element={<Orders />}/>
        <Route path= "/orders/:id" element = {<OrderDetails/>}/>

        <Route path = "/" element ={<Home searchTerm = {searchTerm}/>}/>
        <Route path = "/product/:id" element = {<ProductDetails/>}/>
        <Route path = "/cart" element = {<Cart/>}/>
        <Route path = "/wishlist" element = {<Wishlist/>}/>
        <Route path = "/checklist" element = {<Checklist/>}/>
        
      </Route>
    </Routes> 
    
    
  )
}

export default App;
