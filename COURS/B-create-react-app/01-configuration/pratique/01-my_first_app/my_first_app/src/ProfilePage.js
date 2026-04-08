import React from "react";
import NavBar from "./NavBar";


function ProfilePage(){
    return (
        <div>
            <NavBar />
            <h1>Tout sur votre profil</h1>
            <p>Bienvenue sur votre page de profil !</p>
            <img src="/image/avatar.jpg" alt="Photo de profil" />
        </div>
    )
}

export default ProfilePage;