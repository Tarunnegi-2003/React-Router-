import {createContext, useEffect, useState} from 'react';
import {Route,Routes} from 'react-router-dom';
import Navbar from './assets/Components/Navbar';
import Home from './assets/Components/Home';
import About from './assets/Components/About';
import Contact from './assets/Components/Contact';
import Kids from './assets/Components/Kids';
import Women from './assets/Components/Women';
import Men  from './assets/Components/Men'
import KidsSection from './assets/Components/KidsSection';
import Product from './assets/Components/Product';

const productContext =createContext()
export function App(){
  const[productList,setProductsList]= useState([])
  useEffect(()=>{
    async function getProducts() {
      const res=await fetch ("/products.json")
      const data= await res.json()
      setProductsList
      
    }
  })
}

export default function (){
  return (
    <div>
      <Navbar>
      <Routes>/Home
        element={}
        <Route path='/home' element={<Home/>}/>
         <Route path='/about 'element={<About/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/kids' element={<Kids/>}/>
          <Route path='/men' element={<Men/>}/>
             <Route path='/women' element={<Women/>}/>
             <Route path='/kids/:section'element={<KidsSection/>}/>
             <Route path='/kids/:Section/id' element={<Product/>}/>
      </Routes>
      </Navbar>
    </div>
  )
}
