import React, { useEffect, useState } from "react";
import "../style/kids.css";
import axios from "axios";

const Kids = () => {
 const [mensdata, setMensdata] = useState(["hhh"]);

  const URL = "http://localhost:3001/men";

  const getdata = () => {
    axios
      .get(URL)
      .then((res) => {
        console.log(res.data);
        setMensdata(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    getdata();
  }, []);

  return (
    <section className="mens">
      {mensdata.map((item) => {
        return (
          <div key={item.id} className="MENS-card">
            <img src={item.img} alt="" height="100%" width="100%" />
          </div>
        );
      })}
    </section>
  );
};



export default Kids;
