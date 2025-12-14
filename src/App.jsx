import { useState } from 'react'
import './App.scss'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/client/home'
import UserLogin from './pages/client/login'
import UserRegister from './pages/client/register'
import DetailProduct from './pages/client/details'
import AppBar from './componets/appBar'
import Error from './pages/client/erro404'
import SideBar from './componets/sideBar'
import Category from './pages/client/category'
import UserCart from './pages/client/userCart'

function App() {

  return (
    <div id='app' data-bs-dismiss="offcanvas" aria-label="Close">
      <AppBar></AppBar>
      <SideBar></SideBar>
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/account/login' element={<UserLogin />}></Route>
        <Route path='/account/register' element={<UserRegister />}></Route>
        <Route path='/product/:id' element={<DetailProduct />}></Route>
        <Route path='/category/:category' element={<Category />}></Route>
        <Route path='/cart' element={<UserCart />}></Route>
        <Route path='/*' element={<Error />}></Route>
      </Routes>
    </div>
  )
}

export default App
