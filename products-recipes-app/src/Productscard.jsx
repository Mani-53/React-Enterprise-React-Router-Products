import React from "react";
import { Link } from "react-router-dom";
function Productscard(props) {
    return (
        <Link to={`/display/${props.p.id}`} className="link"> <li className="li">
            <img src={props.p.thumbnail} alt="" id="pimage" />
            <strong>{props.p.title}</strong>
        </li></Link>
    )
}
export default Productscard