import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/master.css";

function Master() {
  const [message, setMessage] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  const handleBtnClick = () => {
    navigate("/home", { state: { course: message } });
  };

  return (
    <>
      <div className="center">
        <div className="header">
          <Link to="/">Main</Link>

          {/* PASS MESSAGE USING LINK */}
          <Link to="/home" state={{ course: message }}>
            Home
          </Link>

          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <h1>This is Main Page</h1>

        <input
          type="text"
          placeholder="Enter Message"
          style={{
            width: 400,
            height: 100,
            padding: 10,
            color: "blue",
            backgroundColor: "yellow",
            fontSize: 20,
          }}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            localStorage.setItem("msg", e.target.value);
          }}
        />

        <br /><br />

        {/* NAVIGATE USING BUTTON */}
        <button onClick={handleBtnClick} className="glass-btn">
          Go to Home
        </button>
      </div>

      <p>I'm belongs to --- {location.state?.course}</p>
    </>
  );
}

export default Master;
