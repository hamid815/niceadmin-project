import { useState } from "react";
import ProfileImg from "../assests/profile-img.jpg"
import "../components/EditprofileC.css"
function EditProfileC() {
  const [profileData, setProfileData] = useState({
    fullName: "Kevin Anderson",
    about:
      "Sunt est soluta temporibus accusantium neque nam maiores cumque temporibus. Tempora libero non est unde veniam est qui dolor. Ut sunt iure rerum quae quisquam autem eveniet perspiciatis odit. Fuga sequi sed ea saepe at unde.",
    company: "Lueilwitz, Wisoky and Leuschke",
    job: "Web Designer",
    country: "USA",
    address: "A108 Adam Street, New York, NY 535022",
    phone: "(436) 486-3538 x29071",
    email: "k.anderson@example.com",
    twitter: "https://twitter.com/#",
    facebook: "https://facebook.com/#",
    instagram: "https://instagram.com/#",
    linkedin: "https://linkedin.com/#",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updated data:", profileData);
  };

  return (
    <form onSubmit={handleSubmit} className="edit-pro">
      <div>
        <h3>Profile Image</h3>
        <div className="pi">
          <img src={ProfileImg} alt="" />
          <div>

          <button className="blue-btn"><i class='bx bx-upload'></i></button>
          <button className="red-btn"><i class='bx bx-trash'></i></button>
          </div>

        </div>
      </div>
      <div>
        <h3>Full Name</h3>
        <input
          type="text"
          name="fullName"
          value={profileData.fullName}
          onChange={handleChange}
          placeholder="Full Name"
          className="w-full border p-2 rounded"
        />
      </div>

      <div>
        <h3>About</h3>
        <textarea
          name="about"
          value={profileData.about}
          onChange={handleChange}
          placeholder="About"
          className="w-full border p-2 rounded"
        />
      </div>
      <div>
        <h3>Company</h3>
        <input
          type="text"
          name="company"
          value={profileData.company}
          onChange={handleChange}
          placeholder="Company"
          className="w-full border p-2 rounded"
        />
      </div>

      <div>
        <h3>Job</h3>
        <input
          type="text"
          name="job"
          value={profileData.job}
          onChange={handleChange}
          placeholder="Job"
          className="w-full border p-2 rounded"
        />
      </div>

      <div>
        <h3>Country</h3>

        <input
          type="text"
          name="country"
          value={profileData.country}
          onChange={handleChange}
          placeholder="Country"
          className="w-full border p-2 rounded"
        />
      </div>

      <div>
        <h3>Address</h3>
        <input
          type="text"
          name="address"
          value={profileData.address}
          onChange={handleChange}
          placeholder="Address"
          className="w-full border p-2 rounded"
        />
      </div>

      <div>
        <h3>Phone</h3>
        <input
          type="text"
          name="phone"
          value={profileData.phone}
          onChange={handleChange}
          placeholder="Phone"
          className="w-full border p-2 rounded"
        />
      </div>
      <div>
        <h3>Email</h3>
        <input
          type="email"
          name="email"
          value={profileData.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full border p-2 rounded"
        />
      </div>
      <div>
        <h3>Twitter profile</h3>
        <input
          type="url"
          name="twitter"
          value={profileData.twitter}
          onChange={handleChange}
          placeholder="Twitter Profile"
          className="w-full border p-2 rounded"
        />
      </div>

      <div>
        <h3>Facebook Profile</h3>

      <input
        type="url"
        name="facebook"
        value={profileData.facebook}
        onChange={handleChange}
        placeholder="Facebook Profile"
        className="w-full border p-2 rounded"
        />
        </div>
        <div>
          <h3>Instagram Profile</h3>

      <input
        type="url"
        name="instagram"
        value={profileData.instagram}
        onChange={handleChange}
        placeholder="Instagram Profile"
        className="w-full border p-2 rounded"
        />
        </div>

        <div>
          <h3>Linkedien Profile</h3>

      <input
        type="url"
        name="linkedin"
        value={profileData.linkedin}
        onChange={handleChange}
        placeholder="LinkedIn Profile"
        className="w-full border p-2 rounded"
      />
        </div>

      <button
        type="submit"
        className="save-change"
      >
        Save Changes
      </button>
    </form>
  );
}

export default EditProfileC;
