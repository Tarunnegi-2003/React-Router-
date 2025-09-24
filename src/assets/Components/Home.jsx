import React from "react";
import { Link } from "react-router-dom";

export default function Home(){
    return(
        <div>
            <Link to="/men">
            <button>men</button>
            </Link>
             <Link to="/women">
            <button>women</button>
            </Link>
             <Link to="/kids">
            <button>kids</button>
            </Link>
        </div>
    )
}