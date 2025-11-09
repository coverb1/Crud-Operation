import React, { useState } from 'react'

const Crudo = () => {
  const[todolist,setTodolist]=useState([])
  const[newlist,setnewlist]=useState("")
  const[editIndex,seteditIndex]=useState(null)
  const[isEditing,setIsediting]=useState(false)
  const handlegetInput=(event)=>{
setnewlist(event.target.value)
  }

  const addtask=()=>{
if (isEditing) {
  const UpdatedTask=[...todolist]
  UpdatedTask[editIndex]=newlist
  setTodolist(UpdatedTask)
  setIsediting(false)
  seteditIndex(null)
  newlist("")
}
else{
  setTodolist([...todolist,newlist])
  setnewlist("")
}
  }

  const handleEdit=(index)=>{
setIsediting(todolist[index])
seteditIndex(index)
setIsediting(true)
  }

  const handleDelete=(SelectedId)=>{
const results=todolist.filter((_,index)=>index!==SelectedId)
setTodolist(results)
  }
  return (
    <div>
        <div className='flex items-center justify-center mt-10 gap-10'>
            <input type="text" placeholder='Add here' className='px-2 py-1 border border-black'
           onChange={handlegetInput}
            />
            <button className='bg-blue-800 px-6 py-2 rounded-sm text-white font-bold'
            onClick={addtask}
            >{isEditing?"Update":"Add"}</button>
        </div>
      {todolist.map((item,index)=>{
return(
    <div className='flex flex-row  justify-center items-center gap-10 mt-10'>
    <p className='text-xl font-bold'>{item}</p>
    <button className='bg-red-700 px-2 py-1 font-bold text-white rounded-lg'
    onClick={()=>handleDelete(index)}
    >Delete</button>
    <button className='bg-green-700 px-3 py-1 text-white font-bold rounded-md'
    onClick={()=>handleEdit(index)}
    >Edit</button>
    </div>
)
      })}
    </div>
  )
}

export default Crudo