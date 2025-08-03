import { useState } from "react";
import "../components/Profileleft.css";
import EditProfileC from "./EditprofileC";

function ProfilePage() {
  const [activeTab, setActiveTab] = useState("overview");

  const getButtonClass = (tab) => {
    return activeTab === tab ? "tab-btn active" : "tab-btn";
  };

  return (
    <div className="pro-button">
      <div className="pbtn">
        <button
          className={getButtonClass("overview")}
          onClick={() => setActiveTab("overview")}
        >
          Overview
        </button>
        <button
          className={getButtonClass("edit")}
          onClick={() => setActiveTab("edit")}
        >
          Edit Profile
        </button>
        <button
          className={getButtonClass("settings")}
          onClick={() => setActiveTab("settings")}
        >
          Settings
        </button>
        <button
          className={getButtonClass("changepassword")}
          onClick={() => setActiveTab("changepassword")}
        >
          Change Password
        </button>
      </div>

      <div className="pro-content">
        {activeTab === "overview" && <Overview />}
        {activeTab === "edit" && <EditProfile />}
        {activeTab === "settings" && <Settings />}
        {activeTab === "changepassword" && <Chpassword />}
      </div>
    </div>
  );
}

function Overview() {
  return (
    <div className="overview">
      <h2>About</h2>
      <p>
        Sunt est soluta temporibus accusantium neque nam maiores cumque
        temporibus. Tempora libero non est unde veniam est qui dolor. Ut sunt
        iure rerum quae quisquam autem eveniet perspiciatis odit. Fuga sequi sed
        ea saepe at unde.
      </p>

      <h2>Profile Details</h2>
      <div>
        <h3>Fuul Name</h3>
        <p>Kevin Anderson</p>
      </div>
      <div>
        <h3>Company</h3>
        <p>Lueilwitz, Wisoky and Leuschke</p>
      </div>
      <div>
        <h3>Job</h3>
        <p>Web Designer</p>
      </div>
      <div>
        <h3>Country</h3>
        <p>USA</p>
      </div>
      <div>
        <h3>Address</h3>
        <p>A108 Adam Street, New York, NY 535022</p>
      </div>
      <div>
        <h3>Phone</h3>
        <p>(436) 486-3538 x29071</p>
      </div>
      <div>
        <h3>Email</h3>
        <p>k.anderson@example.com</p>
      </div>
    </div>
  );
}

function EditProfile() {
  return <div >
    <EditProfileC/>
  </div>;
}

function Settings() {
  return <div className="prof-setting">
    <div>
        <p>Email Notifications</p>
        <div>
            <input type="checkbox" /><span>Changes made to your account</span>
            <input type="checkbox" /><span>Information on new products and services</span>
            <input type="checkbox" /><span>Marketing and promo offers</span>
            <input type="checkbox" disabled /><span>Security alerts</span>

        </div>
        <button className="save-change">Save Changes</button>
    </div>
  </div>;
}

function Chpassword() {
  return <div className="chPassword">
    <div>
        <div>
            Current Password <input type="text" />
        </div>
        <div>
            New Password <input type="text" />
        </div>
        <div>
            Re-enter New Password <input type="text" />
        </div>
    </div>
    <button className="save-change">Change Password</button>
  </div>;
}

export default ProfilePage;
