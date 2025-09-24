import React, { useEffect, useState } from "react"; 

import { Link, useParams } from 'react-router-dom'

export default function KidsSection(){
const {section}= useParams()
let [products,setProducts]=useState([])

console.log(section);

useEffect(()=>{
    async function getProducts() {
        let res= await fetch("/products.json")
        let data= await res.json()
        let filteredData= data.filter((product)=>{
            return product.category=== "kids" && product.subCategory === section
        })
        setProducts(filteredData)
    }
    getProducts()
},[section])

return(
  <div> seraching for -:{section}
  {
    products.length>0?
    products.map((prod, index)=>{
        return(
            <Link to={'/kids/${section}/${prod.id}'}>
            <div key={prod.id}>
                <p>{prod.name}</p>
                <img src={prod.image} alt={prod.name} />
               <s>{prod.price}</s> <span>{prod.discountedPrice}</span>
               <p>{prod.description}</p>
            </div>
            </Link>

        )


    })
    : <p> no products</p>


  }
  </div>
)}

