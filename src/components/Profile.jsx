import React from "react";
import Profileleft from "../components/Profileleft"
import "../components/Profile.css"
import ProfileImg from "../assests/profile-img.jpg"; 

const Profile=()=>{
    return(
        <div className="profileCont">
            <h1>Profile</h1>
            <p>Home /Users / <span>Profile</span></p>
            <div className="profile">
                <div className="profileMe">
                    <div>
                        <img src={ProfileImg} alt="" />
                        <h1>Kevin Anderson</h1>
                        <p>Web Desineger</p>
                        <div>
                            <i class='bx bxl-twitter'></i>
                            <i class='bx bxl-facebook-circle'></i>
                            <i class='bx bxl-instagram' ></i>
                            <i class='bx bxl-linkedin-square'></i>
                        </div>
                    </div>


                </div>

                <div className="profileLeft">
                    <Profileleft/>

                </div>
            </div>

        
        </div>
    )
}
export default Profile;