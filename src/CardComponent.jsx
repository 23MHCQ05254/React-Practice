import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Myimage from "./assets/react.svg"
import laptops from "./assets/image.png"
import "./CardComponent.css"

import Card from "./test"

function CardComponent() {
	const [x, setx] = useState([1, 2, 3]);
	const click = (index) => {
		const temp = x.filter((ele, i) => {
			return i != index
		})
		console.log(temp)
		setx(temp)
	}

	return (
		<>
			<div className="parent">
				{x.map((ele, index) => {

					return (
						<div className="child">
							{ele}-{index}
							<h1 onClick={()=>click(index)}>X</h1>
						</div>
					);

				})}
			</div>
		</>
	);
}

export default CardComponent;



