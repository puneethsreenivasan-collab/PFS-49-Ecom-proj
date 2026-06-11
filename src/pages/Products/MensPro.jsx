import React, { useEffect, useState } from "react";
import "../../style/mensPro.css";
import axios from "axios";
import { Link } from "react-router-dom";

const MensPro = () => {
  const [mensProdata, setMensProdata] = useState(["hhh"]);

  const URL = "http://localhost:3002/products";

  const getdata = () => {
    axios
      .get(URL)
      .then((res) => {
        console.log(res.data);
        setMensProdata(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    getdata();
  }, []);

  return (
    <section className="mensPro">
      {mensProdata.map((item) => {
        return (
          <div key={item.id} className="MENSPRO-card">
          

          <div style={{height:"50%", width:"100%"}}>
                          <img src={item.image} alt="" height="100%" width="100%" />

          </div>

            <div className="MENSPRO-card--info">
              <h3>{item.ProductName} </h3>
              <i> {item.ProductPrice}</i> 
              <p>{item.description}</p>
              <button> add to cart</button>
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default MensPro;
