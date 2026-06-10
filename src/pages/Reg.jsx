import React from "react";
import "../style/reg.css";

const Reg = () => {
  return (
    <div className="REG-Container">
      <h1>Register Form</h1>
      <form action="" className="REG-form">
        <label htmlFor="">Name </label>
        <input type="text" />

        <label htmlFor="">Email </label>
        <input type="email" />

        <label htmlFor="">Date of Birth </label>
        <input type="date" />

        <label htmlFor="">Address </label>
        <input type="text" />
        
        <div>
          <label htmlFor="">Gender </label>
          <label htmlFor="">Male</label>
          <input type="radio" />
          <label htmlFor="">Female</label>
          <input type="radio" />
          <label htmlFor="">other's</label>
          <input type="radio" />
        </div>

        <label htmlFor="">Phone Number </label>
        <input type="number"  />

        <label htmlFor="">Password </label>
        <input type="password" style={{color:"black"}} />

        <label htmlFor="">Confirm Password </label>
        <input type="password"  style={{color:"black"}} />
     
     
          <button type="submit"> register</button>
      </form>
    </div>
  );
};

export default Reg;
