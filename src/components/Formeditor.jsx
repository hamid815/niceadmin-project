import "../components/Formeditor.css";
const Formeditor = () => {
  return (
    <div className="Formeditor">
      <h1>Form Editor</h1>
      <p>Home / forms /Layouts</p>
      <div className="editContent">
        <div>
          <h2>Quil Editor Default</h2>
          <div>
            normal <input type="number" />
            <strong>B</strong>
            <strong>I</strong>
            <strong>U</strong>
            <div>
              Hello world
              <p>This is Quill default editor</p>
            </div>
          </div>
        </div>

        <div>
          <h2>Quil Editor Buble</h2>
          <div>
            <p>Select some text to display options in poppovers</p>

            <div>
              Hello world
              <p>This Buble</p>
            </div>
          </div>
        </div>
      </div>
      <div className="past">
        <h2>Quil Editor Full</h2>
        <p>Quill editor with full toolset</p>
        <div>
          <strong>Normal</strong>
          <strong>B</strong>
          <strong>A</strong>
          <strong>I</strong>
          <strong>U</strong>
          <strong>A</strong>
          <strong>A</strong>
          <strong>X</strong>
          <strong>/</strong>
          <strong>X</strong>

          <div>
            Hello world
            <p>This is quick full editor</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Formeditor;
