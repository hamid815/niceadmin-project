import React from "react";
import "boxicons/css/boxicons.min.css";
import "../components/Formelement.css"
import { color } from "chart.js/helpers";
import Switches from "../components/Switch.jsx";
const Formelement =()=>{
    return(
        <div className="formElementCont">
            <h1>Form Elements</h1>
            <p>Home/Forms/ <span>Elements</span></p>
            <div className="formElement">
                <div className="formElementLeft">
                    <h1>General Form Elements</h1>

                    <div>
                        Text <input type="text" />
                    </div>
                    <div>
                        Email <input type="emeil" />
                    </div>
                    <div>
                        Password <input type="password" />
                    </div>
                    <div>
                        Number <input type="number" />
                    </div>
                    <div>
                        File Upload <input type="file" />
                    </div>
                    <div>
                        Date <input type="date" />
                    </div>
                    <div>
                        Time <input type="time" />
                    </div>
                    <div>
                        Color Picker <input type="color" style={{backgroundColor:"blue"}} />
                    </div>
                    <div>
                        Textarea <input type="textarea" />
                    </div>
                    <div>
                        Radios <div className="radio">
                            <input id="first" type="radio" />
                            <label htmlFor="first">First Radio</label>
                            <input id="second" type="radio" />
                            <label htmlFor="second">Second Radio</label>
                            <input id="dis" type="radio" disabled />
                            <label htmlFor="dis">Disabiled Radio</label>
                        </div>
                    </div>
                    <div>
                        Checkboxes <div className="radio">
                            <input id="ex1" type="checkbox" />
                            <label htmlFor="ex1">Example First Checkbox</label>
                             <input id="ex2" type="checkbox" />
                            <label htmlFor="ex2">Example First Checkbox 2</label>
                        </div>
                    </div>
                    <div>
                        Disabled <input type="text" disabled />
                    </div>
                    <div>
                        Select <select name="" id="">
                            <option value="menu">Option this menu</option>
                            <option value="one">One</option>
                            <option value="two">Two</option>
                            <option value="three">Three</option>
                        </select>
                    </div>
                    <div>
                        Multi Select <select name="" id="" multiple>
                            <option value="menu">Option this menu</option>
                            <option value="one">One</option>
                            <option value="two">Two</option>
                            <option value="three">Three</option>
                        </select>
                    </div>
                    <div>
                        Submit Button <button>Submit Form</button>
                    </div>
                </div>

                {/* ?Form Element right */}

                <div className="formElementRight">
                    <h1>Advanced Form Elements</h1>

                    <div>
                        Switches
                        <Switches/> 
                    </div>
                    <div>
                        Ranges <div className="rangee">
                            <label htmlFor="ranj1">Example Ranges</label>
                            <input type="range" />
                            <label  htmlFor="ranjd">Disabiled Range</label>
                            <input type="range" disabled/>
                            <label htmlFor="ranjs">Min and max with steps</label>
                            <input type="range"step={10} />
                        </div>
                    </div>

                    <div>
                        Floating Labels <div className="floating">
                            <input type="email" placeholder="Email"/>
                            <input type="password" placeholder="Password"/>
                            <input type="textarea" placeholder="Comments"/>
                            <select name="" id="">
                            <option value="menu">Option this menu</option>
                            <option value="one">One</option>
                            <option value="two">Two</option>
                            <option value="three">Three</option>
                        </select>
                        </div>
                    </div>

                    <div>
                        Input groups <div className="floating">

                            <input type="text" placeholder="Username" />
                            <input type="text"placeholder="Reciput Username" />
                            <div>
                                Your variantly URL <div className="floatgr1">
                                    <input type="text" placeholder="https://example.com/users/" />
                                    <input type="text" placeholder="$" />
                                    <div>
                                        <input type="text"placeholder="Username" />
                                        <input type="text" placeholder="Serveces" />
                                    </div>
                                    <input type="tex" placeholder="Width tex"/>
                                </div>
                            </div>
                        </div>
                    </div>


                </div>


            </div>



        </div>
    )
}
export default Formelement;