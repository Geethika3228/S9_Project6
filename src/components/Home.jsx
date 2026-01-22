import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import "../styles/master.css";

function Home() {
  const location = useLocation();

  useEffect(() => {
    alert(localStorage.getItem("msg"));
  }, []);

  const handleBtnClick = () => {
    localStorage.setItem("msg", "");
    alert("LocalStorage cleared");
  };

  return (
    <>
      <div className="center">
        <div className="header">
          <Link to="/">Main</Link>
          <Link to="/home">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <h1>This is Home Page</h1>

        <p>
          <strong>Message:</strong> {location.state?.course}
        </p>

        <button onClick={handleBtnClick} className="glass-btn">
          Clear LocalStorage
        </button>
      </div>
    </>
  );
}

export default Home;

