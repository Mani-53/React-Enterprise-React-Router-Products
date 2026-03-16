import React, { useEffect } from "react";
import Productscard from "./Productscard";
import { Outlet } from "react-router-dom";
import Display from "./Display";
function Products() {
    var [prods, setprods] = React.useState([])
    useEffect(() => {
        fetch("https://dummyjson.com/products").then((res) => { return res.json() })
            .then((data) => { setprods([...data.products]) })
    }, [])
    return (
        <div>
            <ul className="ul">
                {
                    prods.map((p, i) => {
                        return (
                            <Productscard p={p} key={i} />
                        )
                    })
                }
            </ul>
            <Outlet></Outlet>
        </div>
    )
}
export default Products