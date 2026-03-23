
export const Showtask = ({Tasklist,setTasklist,task,setTask}) => {

//    const tasks=[
        // {id:1,name:"Task A",time:"2023/1/3"},
        // {id:2,name:"Task B",time:"2023/1/5"},
        // {id:3,name:"Task C",time:"2023/1/22"}
//     ]

const handleDelete=(id)=>{
     const updatetask=Tasklist.filter(data => data.id !== id)
     setTask(updatetask);
}

const handleEdit=(id)=>{
    const editedtask=Tasklist.find(data => data.id == id);
    setTask(editedtask);
}
 
  return (
   <section className="showTask">
    <div className="head">
        <div>
            <span className="title">TODO</span>
            <span className="count">{Tasklist.length}</span>
        </div>
        <button className="clearAll" onClick={()=>setTasklist([])}>Clear All</button>
    </div>
    <ul>
        { Tasklist.map((data)=>(
            <li key={data.id}>
                <p>
                    <span className="name">{data.name}</span>
                    <span className="time">{data.time}</span>
                </p>
                <i onClick={()=>handleEdit(data.id)} className="bi bi-pencil-square"></i>
                <i onClick={()=>handleDelete(data.id)} className="bi bi-trash"></i>
            </li>
        ))  }
    </ul>
   </section>
  )
}
