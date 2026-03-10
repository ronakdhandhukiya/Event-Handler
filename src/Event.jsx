import { useState } from "react";
import "./Event.css";

function Event() {

  const [message, setMessage] = useState("Welcome...");
  const [color, setColor] = useState("#ffffff");

  const handleClick = () => {
    setMessage("Button Clicked...");
    setColor("#d1f7c4");
  };

  const handleHover = () => {
    setMessage("You are hovering the box ");
    setColor("#ffd6d6");
  };

  const handleLeave = () => {
    setMessage("Mouse left the box");
    setColor("#ffffff");
  };

  const handleChange = (e) => {
    setMessage(e.target.value);
  };

  return (
    <div className="app">

      <div className="card" style={{ backgroundColor: color }}>

        <h1 className="heading">React Event Handler</h1>

        <p className="message">{message}</p>

        <button className="btn" onClick={handleClick}>
          Click Event
        </button>

        <input
          type="text"
          className="input"
          placeholder="Type something..."
          onChange={handleChange}
        />

        <div
          className="hover-box"
          onMouseEnter={handleHover}
          onMouseLeave={handleLeave}
        >
          Hover Area
        </div>

      </div>

    </div>
  );
}

export default Event;