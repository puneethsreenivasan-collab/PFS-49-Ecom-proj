import React from "react";
import "../style/nav.css";
import logo from "../assets/logo.jpg";
import { Link } from "react-router-dom";

const Nav = () => {
  return (
    <nav>
      <div className="nav-logo">
        <img src={logo} alt="" />
      </div>
      <div className="nav-list">
        <Link to={"/"}> Home</Link>
        <Link to={"/Beauty"}> Beauty</Link>
        <Link to={"/Genz"}> Genz</Link>
        <Link to={"/Kids"}> Kids</Link>
        <Link to={"/Mens"}>Mens</Link>
        <Link to={"/Women"}>Women</Link>
      </div>
      <div className="nav-search"></div>
      <div className="nav-btn">
        <Link to={"/Log"}>
          <button>Login</button>
        </Link>
        <Link to={"/Reg"}>
          <button>Register</button>
        </Link>

        <Link to={"/cart"}>
          <button>Cart</button>
        </Link>



        <Link to={"/Admin/CreatePoduct"}>
          <button>Admin</button>
        </Link>

      </div>
    </nav>
  );
};

export default Nav;
