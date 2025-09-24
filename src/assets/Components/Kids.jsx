import React from "react";
import { Link } from "react-router-dom";

export default function Kids(){
    return(
        <div>
            <Link to="/kids/Topwear">
            <button>Top wear</button>
            </Link>
             <Link to="/kids/Bottompwear">
            <button>bottom wear</button>
            </Link>
             <Link to="/kids/footpwear">
            <button> foot wear</button>
            </Link>
        </div>
    )
}