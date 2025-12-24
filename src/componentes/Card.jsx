

import React from "react";
import { Bookmark } from "lucide-react";
import "./Card.css";

function Card(props) {
  return (
    
      <div className="card">
        <div className="top">
          <img src="https://tse4.mm.bing.net/th/id/OIP.LQFJpzdtmpWuVzeq6g1-8QHaGS?pid=Api&P=0&h=180" />
          <button>
            Save <Bookmark />{" "}
          </button>
        </div>
        <div className="center">
          <h3>
             {props.company} <span> {props.datePosted}</span>{" "}
          </h3>
          <h2>{props.post}</h2>
          <div>
            <h4>{props.tag1}</h4>
            <h4>{props.tag2}</h4>
          </div>
        </div>
        <div className="bottom">
          <div>
            <h3>${props.pay}/h</h3>
            <p>{props.location}</p>
          </div>
          <button>Apply know</button>
        </div>
      </div>
 
  );
}

export default Card;


 