import React from "react";
import ReactDom from "react-dom/client";

import "./style.css";

import f1 from "./assets/images/f1.jpg"
import f2 from "./assets/images/f2.jpg"
import f3 from "./assets/images/f3.jpg"
import f4 from "./assets/images/f4.jpg"
import f5 from "./assets/images/f5.jpg"
import f6 from "./assets/images/f6.jpg"


const root = ReactDom.createRoot(document.getElementById("root"));

//card components

function Card(props){
  return(

        
        <div className="Card">
            <img src={props.image} alt={props.title}></img>
            <p>{props.title}</p>
        </div>

       
  
  )
}

var arr = [
  { image: f1, title: "Pizza Delight" },
  { image: f2, title: "Cupcake Treat" },
  { image: f3, title: "Fresh Salad" },
  { image: f4, title: "Coffee Time" },
  { image: f5, title: "Fruit smoothie" },
  { image: f6, title: "platters" },
   { image: f1, title: "Pizza Delight" },
  { image: f2, title: "Cupcake Treat" },
  { image: f3, title: "Fresh Salad" },
  { image: f4, title: "Coffee Time" },
  { image: f5, title: "Fruit smoothie" },
  { image: f6, title: "platters" },
 
 
];





root.render(
<div className="title">
  <h1> Food and Drink Gallery </h1>
<div className="Container">
    {
      arr.map(function(item,index){
        return(
          <Card  image={item.image}
            title={item.title}>

          </Card>
        )
      })

      
    }

  </div>
</div>
  
  
)