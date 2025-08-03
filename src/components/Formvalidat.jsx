import "../components/Formvalidat.css"
const Formvalidat=()=>{
    return(
        <div className="Formvalidation">
            <h1>Form Validation</h1>
            <p>Home/Form/ <span>Validation</span></p>
            <div className="formValidat">
                <div className="form">
                    <div>
                        <h2>Browser Default</h2>
                        <p>Browser default validation with using the required keyword. Try submitting the form below. Depending on your browser and OS, you’ll see a slightly different style of feedback.</p>

                        <div>
                            <div>
                                First Name <input type="text" />
                            </div>
                            <div>
                                Last Name <input type="text" />
                            </div>
                            <div>
                                Username <input type="text" />
                            </div>
                            <div>
                                City <input type="text" />
                            </div>
                            <div>
                                Choise <select name="" id="">
                                    <option value="">Choise</option>
                                </select>
                            </div>
                            <div>
                                Zip <input type="text" />
                            </div>
                        </div>
                        <div>
                            <input type="checkbox" /><span>Agree to terms and conditions</span>
                        </div>
                        <button className="subbtn">Submit form</button>
                    </div>
                </div>

                <div className="form">
                    <div>
                        <h2>Custom Styled Validation</h2>
                        <p>For custom Bootstrap form validation messages, you’ll need to add the novalidate boolean attribute to your  This disables the browser default feedback tooltips, but still provides access to the form validation APIs in JavaScript.</p>

                        <div>
                            <div>
                                First Name <input type="text" />
                            </div>
                            <div>
                                Last Name <input type="text" />
                            </div>
                            <div>
                                Username <input type="text" />
                            </div>
                            <div>
                                City <input type="text" />
                            </div>
                            <div>
                                Choise <select name="" id="">
                                    <option value="">Choise</option>
                                </select>
                            </div>
                            <div>
                                Zip <input type="text" />
                            </div>
                        </div>
                        <div>
                            <input type="checkbox" /><span>Agree to terms and conditions</span>
                        </div>
                        <button className="subbtn">Submit form</button>
                    </div>

                    <div>
                        <h2>Custom Styled Validation with Tooltips</h2>
                        <p>If your form layout allows it, you can swap the .-feedback classes for .-tooltip classes to display validation feedback in a styled tooltip. Be sure to have a parent with position: relative on it for tooltip positioning. In the example below, our column classes have this already, but your project may require an alternative setup.</p>

                        <div>
                            <div>
                                First Name <input type="text" />
                            </div>
                            <div>
                                Last Name <input type="text" />
                            </div>
                            <div>
                                Username <input type="text" />
                            </div>
                            <div>
                                City <input type="text" />
                            </div>
                            <div>
                                Choise <select name="" id="">
                                    <option value="">Choise</option>
                                </select>
                            </div>
                            <div>
                                Zip <input type="text" />
                            </div>
                        </div>
                        <div>
                            <input type="checkbox" /><span>Agree to terms and conditions</span>
                        </div>
                        <button className="subbtn">Submit form</button>
                    </div>
                </div>

            </div>


        </div>
    )
}
export default Formvalidat;