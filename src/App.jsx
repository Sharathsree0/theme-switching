



import { useState } from 'react';
import './App.css';
function App() {
const [color,setcolor]=useState('')
  return( 
    <div  style={{backgroundColor:color, width:'100%',height:'1000vw',}}>
   <button className='button' onClick={()=>{setcolor(color==''?'black':'')}}>changecolor</button>
   </div>
   
  )
}
export default App
