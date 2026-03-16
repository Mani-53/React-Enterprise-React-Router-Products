import React from "react";
import Recipecard from "./Recipecard";
function Recipes() {
    var [recipes, setrecipe] = React.useState([])
    React.useEffect(() => {
        fetch(`https://dummyjson.com/recipes/`)
            .then((res) => { return res.json() })
            .then((data) => { setrecipe([...data.recipes]) })
    }, [])
    return (
        <div>
            <ul id="recipeul">
                {
                    recipes.map((recipe, i) => {
                        return <Recipecard r={recipe} key={i} />
                    })
                }
            </ul>
        </div>
    )
}
export default Recipes