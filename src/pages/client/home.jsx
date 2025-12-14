import React from "react"
import { Link  } from "react-router-dom"
import "../css/home.scss" 

function Home(){

    return(
        <div id="home-page">
            <h1>Home</h1>
            <Link to={"/account/login"}>Login</Link> <br />
            <Link to={"/account/register"}>Register as a new client</Link>
        </div>
    )
}

export default Home