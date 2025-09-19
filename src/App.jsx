import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import CardComponent from './CardComponent'
import Myimage from "./assets/react.svg"
import laptops from "./assets/image.png"
import "./CardComponent.css"

import Card from "./test"
function App() {

  // const [Data,setData]=useState(0);

  // const Change=() =>{
  //    setData(Data+1);
  // }
  // return (
  //   <>
  //     <button onClick={Change}>click me..!</button>
  //     <h1>{Data}</h1>
  //   </>
  // );
  const [x,setx]=useState(true);
  const Check=()=>{
    setx(!x);
  }
  return(
	<>
		<h1 >{x ? "hii" : "bye" } </h1>
		<button onClick={Check}>Check</button>

	</>
  )

}

export default App;