import {useState} from 'react'

function App()
{

  const [task,setTask]=useState("");
  const [tasks,setTasks]=useState([]);


    function addTasks() {
    
    if (task.trim() === "") return;
    setTasks(tasks=>[...tasks, { id:Date.now(),text: task, completed: false }]);//Date.now()give current id of element
    setTask("");
    console.log(tasks)
    
  }

  const deleteTasks=(index)=>{

    const newTasks=tasks.filter((_,i)=>i!==index);
    setTasks(newTasks);

  }

  const doneTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };
  
  return(
    <>
  
    <div className='container'>

    <div className="To-Do-List">
     <h1>To-Do List ✅</h1>
    </div>

    <div className="input-field">
      <input type="text" placeholder='Add a Task...' value={task} onChange={(e)=>setTask(e.target.value)}></input>
      <button className="add-button" onClick={addTasks}>Add +</button>
    </div>


      <ol >

      {tasks.map((t,index)=>
      <li className='tasks' key={t.id}>
      <span  style={{
        textDecoration:t.completed?"line-through":"none",
        color:t.completed?"#888":"#000",
      }}>{t.text}</span>
      <div className='set-button'>
      <button  className="done-button" onClick={()=>doneTask(index)} >Done</button>
      <button  className="delete-button" onClick={()=>deleteTasks(index)}>Delete</button>
      </div>
      </li>)}

      </ol>
    </div>
    </>
  )

}

export default App;