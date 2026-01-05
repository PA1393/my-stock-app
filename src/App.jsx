import { useState } from 'react'
import { useEffect } from 'react'




function App() {
  const [symbol, setSymbol] = useState("");
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const[arr, setArr] = useState([]);
const [activeSymbol, setActiveSymbol] = useState(null);

  const symbolChange = (e) =>{
    setSymbol(e.target.value);
  }


  const minutesChange = (e) => {
    setMinutes(e.target.value);
  }


  const secondsChange = (e) => {
    setSeconds(e.target.value);
  }
 
  const clicked =() => {
   setActiveSymbol(symbol);
  }


  return (
      <div>
        <h1> SCE’s Financial Advising App </h1>
       


    <label>Symbol: </label>
    <input value = {symbol} onChange = {symbolChange} />


    <label>Minutes: </label>
    <input value = {minutes} onChange = {minutesChange}/>  


    <label>Seconds: </label>
    <input value = {seconds} onChange = {secondsChange} />
   
    <button onClick = {clicked}> SUBMIT</button>

    <ul> 
    

    </ul>


      </div>
  )


}


export default App;






