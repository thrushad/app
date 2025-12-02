import { useState } from "react";

export default function App(){
  const[w,setW]=useState("");
  const[h,setH]=useState("");
  const[b,setB]=useState("");

const calcBmi=()=>{
  const heightM=h/100;
  const bmiValue=(w/(heightM*heightM)).toFixed(2);
  setB(bmiValue);
};
return (
  <div>
    <input placeholder="kg" value={w} onChange={(e)=>setW(e.target.value)}/>
    <input placeholder="cm" value={h} onChange={(e)=>setH(e.target.value)}/>
    <button onClick={calcBmi}>calc</button>
    {b && <div>bmi:{b}</div>}
    
  </div>
)
}