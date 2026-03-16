import React from "react";
import { Link } from "react-router-dom";
function Recipecard(props) {
    return (
        <Link to={`/displayrecipe/${props.r.id}`} className="link">
            <li className="recipeli">
                <img src={props.r.image} alt="" className="recipeimage" />
                <strong style={{marginTop:"10px"}}>{props.r.name}</strong>
            </li>
        </Link>
    )
}
export default Recipecard