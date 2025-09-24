import React from "react";

import { Link } from "react-router-dom";

export default function Women(){
    return(
        <div>
            <Link to="/women"> 
            <button>Topwear</button>
            </Link >
             <Link to="/women">
            <button>bottom wear</button>
            </Link>
             <Link to="/women">
            <button> footwear</button>
            </Link>
        </div>
    )
}