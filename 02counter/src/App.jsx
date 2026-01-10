import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
 let [counter,setCounter] =   useState(15)
 

const addValue = () =>{
  console.log("clicked",counter);
    setCounter(prevCounter =>prevCounter + 1 ); //setcounter func accept call back function and its gives us prev value or prevcounter 
  setCounter(prevCounter =>prevCounter + 1 );  //setcounter func accept call back function and its gives us prev value or prevcounter 
  setCounter(prevCounter =>prevCounter + 1 );  //setcounter func accept call back function and its gives us prev value or prevcounter 
  setCounter(prevCounter =>prevCounter + 1 );  //setcounter func accept call back function and its gives us prev value or prevcounter 

  
  
  for (let index = 1; index < 20; index++) {
    if(counter == 20){
      break
     
    }else{
      //setCounter(counter +1)
    }
    
  }
 
}

const removeValue = () =>{
for (let index = 1; index < 20; index++) {
  
   if(counter == 0){
     break
   }else{
      setCounter(counter - 1)
   }
}


}

  return (
    <>
      <h1>Chai aur react</h1>
      <h2>Counter value:{counter}</h2>
      <button 
      onClick={addValue}
      >Add value {counter}</button>

      <br />
      <button
      onClick={removeValue}
      >remove value{counter}</button>
      <p>footer:{counter}</p>       
    </>

  )
}

export default App
