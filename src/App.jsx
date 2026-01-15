import { Component, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Products from './components/products'
import CreateProduct from './components/CreateProduct'
import Signup from './components/signup'
import { Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Login from './components/login'

function App() {

  return (
    <>
    <Navigation/>
    <Routes>
      <Route path='/' Component={Products}/>
      <Route path='/create' Component={CreateProduct}/>
      <Route path='/signup' Component={Signup}/>
      <Route path='/login' Component={Login}/>
    </Routes>
    </>
  )
}


export default App
