
export const Addtask = ({Tasklist,setTasklist,task,setTask}) => {
 
  const handleSubmit=(e)=>{
        e.preventDefault();

        if(task.id){
           const date=new Date();
           const updatelist=Tasklist.map((data)=>(
                  data.id == task.id ? {id:task.id,name:task.name,time:`${date.toLocaleTimeString()} ${date.toLocaleDateString()}`} : data
           ));
           setTasklist(updatelist)
           setTask({});
        }else{ 
      const date=new Date();
      // to store data in as a seperate item we created new object
      const newTask={
        id:date.getTime(),
        name:e.target.task.value,
        time: `${date.toLocaleTimeString()} ${date.toLocaleDateString()}`
      }
       setTasklist([...Tasklist,newTask]); //... takses all data
        setTask({});  //sending empty value so when we write data in input field after writing it will remove value from that form field
    }
      e.target.task.value=""  //entry box will be clear after entering data
    
      };

  return (
    <section className="addTask">
        <form onSubmit={handleSubmit}>
            <input type="text" name="task" placeholder="add task" value={task.name || ""} autoComplete="off" maxLength="25" onChange={(e)=>setTask({...task,name:e.target.value})} />
            <button type="submit">{task.id ? "Update" : "Add"}</button>
        </form>
    </section>
  )
}
