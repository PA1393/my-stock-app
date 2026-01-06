import { useState } from 'react'
import { useEffect } from 'react'



function App() {
  const [symbol, setSymbol] = useState("");
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [symbolState, setSymbolState] = useState(null);
  const[arr, setArr] = useState([]);
 
  useEffect(() => {
    if(symbolState == null){
      return;
    }


    const delay = (Number(minutes) * 60 + Number(seconds)) * 1000;


    function fetchStock(){
    fetch(`https://finnhub.io/api/v1/quote?symbol=${symbolState}&token=d52gju1r01qkgn1bgc6gd52gju1r01qkgn1bgc70`)
    .then(response => response.json())
    .then(data => {
      const newRow = {
      symbol: symbolState,
      currPrice: data.c,
      high: data.h,
      low: data.l,
      morningPrice: data.o,
      ydayPrice: data.pc,
      time: new Date().toLocaleTimeString(),
      changeSinceYday:data.d,
      changeInPercent: data.dp
    };
      setArr(prevRows => [...prevRows, newRow]);
    } )
    .catch(err => console.error("Error fetching:", err));
    }


    fetchStock();


    const intervalId = setInterval(() => {
      fetchStock();
   


    }, delay);


    return () => clearInterval(intervalId); // check


  }, [symbolState] );
 








  const symbolChange = (e) =>{
    setSymbol(e.target.value);
  }


  const minutesChange = (e) => {
    setMinutes(e.target.value);
  }


  const secondsChange = (e) => {
    setSeconds(e.target.value);
  }


  const setState = () => {
    setSymbolState(symbol);
  }
 
  const clear = () => {
    setArr([]);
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
   
    <button onClick = {setState}> SUBMIT</button>


     <button onClick = {clear}> Clear</button>

<p></p>
   <table border="3" >
  <thead>
    <tr>
      {/* 1. HEADERS */}
      <th>Time</th>
      <th>Symbol</th>
      <th>Price ($)</th>
      <th>High ($)</th>
      <th>Low ($)</th>
      <th>Open ($)</th>
      <th>Prev Close ($)</th>
      <th>Change ($)</th>
      <th>Change (%)</th>
    </tr>
  </thead>


  <tbody>
    {/* 2. MAPPING THE ROWS */}
    {arr.map((row, index) => (
      <tr key={index}>
        <td>{row.time}</td>
        <td>{row.symbol}</td>
        <td>${row.currPrice}</td>
        <td>${row.high}</td>
        <td>${row.low}</td>
        <td>${row.morningPrice}</td>
        <td>${row.ydayPrice}</td>    
        <td>  {row.changeSinceYday}  </td>
        <td>  {row.changeInPercent}%</td>
      </tr>
    ))}
  </tbody>
</table>


     
     
      </div>
  )


}


export default App;





