import React from 'react'

export default function NavBar() {

    const pages = [
    "home",
    "blog",
    "pics",
    "bio",
    "art",
    "shop",
    "about",
    "contact",
    ];

    const navLinks = pages.map((page) => {
        return <a href={"/"+ page}>&nbsp;{page}</a>
    
    });

    return (
        <nav>
            {navLinks}
        </nav>
    )
}
