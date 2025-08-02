import React from "react";
import "./Career.css"
import careerimg from '../assets/Career/careerimg1.jpg'
// import logo from '../assets/react.svg'
function Career() {





    return (
        <>
            <section className="careersection1">
                {/* <div className="careersection1content"> */}

                <div className="careerdiv1">
                    <img src={careerimg} alt="img" />
                </div>
                    <div className="careerform">
                        <h3>Application Form</h3>
                        <form className="formdata">
                            <input type="text" placeholder="Enter Name" />
                            <input type="text" placeholder="Enter Email" />
                            <input type="text" placeholder="Enter Number" />
                            <input type="text" placeholder="Enter Address" />
                            <input type="file" />
                            <textarea name="" id="" cols="10" role="4" placeholder="Enter Message"></textarea>
                            <button className="careerformbutton">Submit</button>
                        </form>
                    </div>
            </section>



        </>

    )

} export default Career