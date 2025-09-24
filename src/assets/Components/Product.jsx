import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
export default function Product(){
    const { Section,id } = useParams()
 const {productList}= useContext(productContext)
 console.log(productList);
 let [product,setProduct]=useState({})
useEffect(()=>{
    const filteredDataa=productList.filter((prod)=>{
        return prod.category=== "kids" && prod.subCategory
    })

})
 
    return(
        <div>
            {Section}
             {id}
        </div>
    )

}