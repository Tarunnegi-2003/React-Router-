import React from "react"
import { Link } from "react-router-dom"


export default function Navbar(){
    return(
        <div>
            
            <Link to="/home">
            <button>Home</button>
            </Link>

            <Link to="/aboutus">
            <button>about us</button>
            </Link>

            <Link to="/contactus">
            <button>contact us</button>
            </Link>
        </div>
    )
}