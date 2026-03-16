import React from "react";
import { useParams } from "react-router-dom";
function Displayrecipe() {
    var { id } = useParams()
    var [recipe, setrecipe] = React.useState({})
    React.useEffect(() => {
        fetch(`https://dummyjson.com/recipes/${id}`)
            .then((res) => { return res.json() })
            .then((data) => {
                setrecipe(data)
            })
    }, [id])
    return (
        <div id="dire">
            <div className="displayrecipe">
                <img src={recipe.image} alt="" className="displayrecipeimage" />
                <div className="displayrecipedetails">
                    <table>
                        <tr>
                            <td className="recipedetailstd">
                                <strong>Name:</strong>
                            </td>
                            <td className="recipedetailstd">
                                <strong> {recipe.name}</strong>
                            </td>
                        </tr>
                        <tr>
                            <td className="recipedetailstd">
                                <strong>Mealtype:</strong>
                            </td>
                            <td className="recipedetailstd">
                                <strong> {recipe.mealType && recipe.mealType.length > 0 ? recipe.mealType[0] : ""}</strong>
                            </td >
                        </tr>
                        <tr>
                            <td className="recipedetailstd">
                                <strong>Rating:</strong>
                            </td >
                            <td className="recipedetailstd">
                                <strong> <i className="bi bi-star-fill" style={{ color: "gold" }}></i>{recipe.rating}</strong>
                            </td>
                        </tr>
                    </table>
                </div>
            </div>

        </div >
    )
}
export default Displayrecipe