import {Pyramid} from "lucide-react";

function Card(props) {
  console.log(props)
  return (
     <div className="card">

        <div className="top">
          <img src={props.profile} alt="" />
        </div>

        <div className="centre">
          <div>
            <h2>{props.name}</h2>
          </div>
          <div className="centreText">
            {props.skill}
          </div>
        </div>

        <div className="bottom">
            <button>$ {props.price}/Hrs</button>
        </div>
        
      </div>
  )
}

export default Card
