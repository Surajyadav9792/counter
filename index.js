import React, { useMemo,useEffect,useState} from "react";
import ReactDOM from "react-dom/client";
import Increment from "./src/increment";  
import Decrement from "./src/decrement";  


function App(){
 let [count,setcount]=useState(0);
  return (
    <>
    <h1> parent counter is {count}</h1>
  {/* yaha hame count aur setcount ko as a argument bhej raha hu jise jsx me propes kahate hai */}
      < Increment count={count} setcount={setcount} />

      < Decrement count={count} setcount={setcount} />
    </>
  )
}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

