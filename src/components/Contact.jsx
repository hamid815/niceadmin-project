import "../components/Contact.css";
const Contact = () => {
  return (
    <div className="contact">
      <h1>Contact</h1>
      <p>
        Home /Pages/ <span>Contact</span>
      </p>
      <div className="contactCont">
        <div className="contactL">
          <div>
            <i class="bx bxs-location-plus"></i>
            <h2>Address</h2>
            <p>A108 Adam Street,</p>
            <p>New York, NY 535022</p>
          </div>
          <div>
            <i class="bx bx-phone"></i>
            <h2>Call US</h2>
            <p>+1 5589 55488 55</p>
            <p>+1 6678 254445 41</p>
          </div>
          <div>
            <i class="bx bxs-envelope"></i>
            <h2>Email US</h2>
            <p>info@example.com</p>
            <p>contact@example.com</p>
          </div>
          <div>
            <i class="bx bxs-time-five"></i>
            <h2>Open Hours</h2>
            <p>Monday - Friday</p>
            <p>9:00AM - 05:00PM</p>
          </div>
        </div>
        <div className="contactR">
          <div>
            <input type="text"placeholder="Name" />
            <input type="email"placeholder="Email" />
          </div>
          <input type="text" placeholder="Subject"/>
          <textarea name="" id=""placeholder="Message"></textarea>
          <button className="sendM">Send Message</button>
        </div>
      </div>
    </div>
  );
};
export default Contact;
