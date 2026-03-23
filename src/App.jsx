import './App.css';

// import { useState } from 'react'
import { Header } from "./components/Header";
import { Addtask } from "./components/Addtask";
import { Showtask } from "./components/Showtask";
import { useEffect, useState } from 'react';

function App() {
  
  const [Tasklist,setTasklist]=useState( JSON.parse(localStorage.getItem("Tasklist"))||[]);
  const[task,setTask]=useState({}); //when we click edit then that data to be display for editing

useEffect(()=>{
  localStorage.setItem("Tasklist",JSON.stringify(Tasklist))
},[Tasklist]);

  return (
    <div className="App">
      
      <Header />
      <Addtask Tasklist={Tasklist}  setTasklist={setTasklist}
                task={task} setTask={setTask} />
      <Showtask Tasklist={Tasklist}  setTasklist={setTasklist} 
                 task={task} setTask={setTask}/>
    </div>
  );
}

export default App
