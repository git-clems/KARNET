import { useParams } from "react-router"

function Category(){

    const cat = useParams().category

    return(
        <h1>Category of product {cat} </h1>
    )

}

export default Category