import React from "react";
import "./CardComponent.css";

const CardComponent = (props) => {
  return (
    <>
      <div className="card">
        <img src={props.Data.image} alt={props.Data.name} className="image"/>
        <h3>{props.Data.name} </h3>
        <p className="price">$Price: {props.Data.price}</p>
        <div className="description">
          {props.Data.description}
        </div>
        <div className="catogory">
          {props.Data.category}
        </div>
        <p className="rating">
          {props.Data.rating}
        </p>
      </div>
    </>
  );
};

export default CardComponent;