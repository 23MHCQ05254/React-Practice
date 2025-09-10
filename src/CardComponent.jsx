import React from "react";
import Myimage from "./assets/react.svg"; 
import profile from "./assets/profile.png"; 

import "./CardComponent.css";

const CardComponent = (props) => {

  // MyList should be an array of objects

  return (
    <>

      {/* <div className="parent">
        {MyList.map((ele) => (
          <div className="card" >
            <img src={ele.image} alt={ele.name} className="image"/>
            <div>
              <p>Price: {ele.price}</p>
              <p>Brand: {ele.name}</p>
            </div>
          </div>
        ))}
      </div> */}


      <div className="card">

		 <img src="{props.Myimage}" alt="" />

		 <h3>{props.name} </h3>

		 <p style={{color:"red"}}>Price :{props.price}</p>

		 <div className="description">
			
			{props.description}

		 </div>

		 <div className="catogory">
			{props.category}
		 </div>

		 <p className="rating">
			{props.rating}
		 </p>

	  </div>

    </>
  );
};

export default CardComponent;
