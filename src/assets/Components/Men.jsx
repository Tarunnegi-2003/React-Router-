import React from "react";

import { Link } from "react-router-dom";
export default function Men(){
    return(
        <div>
            <Link to="/men/topwear"> 
            <button>Topwear</button>
            </Link>
             <Link to="/men/bottomwear">
            <button>bottom wear</button>
            </Link>
             <Link to="/men/footwear">
            <button> footwear</button>
            </Link>
        </div>
    )
}