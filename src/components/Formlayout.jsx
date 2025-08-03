import "../components/Formlayout.css";
const Formlayout = () => {
  return (
    <div className="Formlayout">
      <h1>Form Layouts</h1>
      <p>
        Home/Forms/ <span>Layouts</span>
      </p>
      <div className="formlayoutDiv">
        <div className="layotleft">
          <div>
            <h2>Horizontal Form</h2>
            <div>
              your name <input type="text" />
            </div>
            <div>
              Email <input type="email" />
            </div>
            <div>
              Password <input type="password" />
            </div>
            <div>
              Radios{" "}
              <div>
                <input type="radio" /> <span>First radio</span>
                <input type="radio" /> <span>Second Radio</span>
                <input type="radio" disabled /> <span>Disabled radio</span>
              </div>
            </div>
            <button className="subbtn">Submit </button>
            <button className="restbyn">Reset</button>
          </div>

          <div>
            <h2>Multi colums form</h2>
            <div>
              your name <input type="text" />
            </div>
            <div>
              Email <input type="email" />
            </div>
            <div>
              Password <input type="password" />
            </div>
            <div>
              Address <input type="text" placeholder="Address" />
            </div>
            <div>
              Address 2 <input type="text" placeholder="Address 2" />
            </div>
            <div>
              <input type="radio" /> <span>Check me</span>
            </div>
            <button className="subbtn">Submit </button>
            <button className="restbyn">Reset</button>
          </div>
        </div>
        <div className="layotleft">
          <div>
            <h2>Vertical form</h2>
            <div>
              your name <input type="text" />
            </div>
            <div>
              Email <input type="email" />
            </div>
            <div>
              Password <input type="password" />
            </div>
            <div>
              Address <input type="text" placeholder="Address" />
            </div>

            <button className="subbtn">Submit </button>
            <button className="restbyn">Reset</button>
          </div>

          <div>
            <h2>No Labels / Placeholders as labels Form</h2>
            <div>
              your name <input type="text" />
            </div>
            <div>
              Email <input type="email" />
            </div>
            <div>
              Password <input type="password" />
            </div>
            <div>
              Address <input type="text" placeholder="Address" />
            </div>
            <div>
              <div>
                City <input type="text" placeholder="City" />
              </div>
              <div>
                <select name="" id="">
                  <option value="">Choise</option>
                  <option value="">...</option>
                </select>
              </div>
              <button className="subbtn">Submit </button>
              <button className="restbyn">Reset</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Formlayout;
