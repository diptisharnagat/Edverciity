import React from "react";
import './Header.css'
import { Link } from "react-router-dom";
 


function Header(){


    return(
        <>
        <header>
              
            <nav>

                <Link to={'/'}>About</Link>
                 <Link to={'/Career'}>Career</Link>
                 <Link to={'/Contact'}>Contact</Link>
                  <Link to={'/Internship'}>Internship</Link>
                   <Link to={'/StudentProject'}>StudentProject</Link>
                    <Link to={'/Testimonials'}>Testimonials</Link>

               {/* <li>About</li>
               <li> Career</li>
               <li> Contact</li>
               <li>Internship</li>
               <li>StudentProject</li>
               <li>Testimonials</li> */}
            </nav>
        </header>
        </>
    )
}
export default Header