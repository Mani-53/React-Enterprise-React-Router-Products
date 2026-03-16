import React from "react";
import { useParams } from "react-router-dom";
function Display() {
    var { id } = useParams()
    var [prod, setprod] = React.useState({})
    React.useEffect(() => {
        fetch(`https://dummyjson.com/products/${id}`)
            .then((res) => { return res.json() })
            .then((data) => {
                setprod(data)
            })
    }, [id])

    return (
        <div id="displayprod">
            <div id="displaymain">
                <img src={prod.thumbnail} alt="" />
                <div className="productdetails">
                    <table>
                        <tbody>
                            <tr>
                                <td className="prodtd">
                                    <strong>Title</strong>
                                </td>
                                <td>
                                    <strong> {prod.title}</strong>
                                </td>
                            </tr>
                            <tr>
                                <td className="prodtd">
                                    <strong>Category:</strong>
                                </td>
                                <td>
                                    <strong> {prod.category}</strong>
                                </td>
                            </tr>
                            <tr>
                                <td className="prodtd">
                                    <strong>Price:</strong>
                                </td>
                                <td>
                                    <strong> ${prod.price}</strong>
                                </td>
                            </tr>
                            <tr>
                                <td className="prodtd">
                                    <strong>Rating:</strong>
                                </td>
                                <td>
                                    <strong> <i className="bi bi-star-fill" style={{ color: "gold" }}></i>{prod.rating}</strong>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
export default Display