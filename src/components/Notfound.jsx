import "../components/Notfounf.css"
import Notf from "../assests/notf.png"
import { Link } from "react-router-dom"
const Notfounf =()=>{
    return(
        <div className="notfound-container">
      <div className="not">
        <h1>404</h1>
        <h2>The page you are looking for doesn't exist.</h2>
        <Link to="/app/dashboard">
          <button className="back-home">Back to home</button>
        </Link>

        <div className="notfound-illustration">
          <img src={Notf} alt="404 Illustration" />
        </div>

        <p className="credit">
          Designed by <a href="https://bootstrapmade.com">BootstrapMade</a>
        </p>
      </div>
    </div>

    )
}
export default Notfounf;