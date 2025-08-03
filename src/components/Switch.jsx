import React, { useState } from "react";
import "../components/Switch.css";

const Switches = () => {
  const [checked, setChecked] = useState(true);

  return (
    <div className="switches-container">
      <div className="switch-wrapper">
        <label className="switch">
          <input type="checkbox" />
          <span className="slider"></span>
        </label>
        <span>Default switch checkbox input</span>
      </div>

      <div className="switch-wrapper">
        <label className="switch">
          <input type="checkbox" checked={checked} onChange={() => setChecked(!checked)} />
          <span className="slider"></span>
        </label>
        <span>Checked switch checkbox input</span>
      </div>

      <div className="switch-wrapper">
        <label className="switch">
          <input type="checkbox" disabled />
          <span className="slider"></span>
        </label>
        <span>Disabled switch checkbox input</span>
      </div>

      <div className="switch-wrapper withdis">
        <label className="switch">
          <input type="checkbox" checked disabled />
          <span className="slider"></span>
        </label>
        <span>Disabled checked switch checkbox input</span>
      </div>
    </div>
  );
};

export default Switches;
