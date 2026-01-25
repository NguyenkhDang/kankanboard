import { useState } from "react"

const AddTask = ({ onSubmit }) => {
  const [addTask, setAddTask] = useState({
    title: "",
    codeLanguage: ""
  })

  const handleSubmit = () => {
    if (!addTask.title.trim()) return
    onSubmit(addTask)
    setAddTask({
      title: "",
      codeLanguage: ""
    })
  }
  

  return (
    <div>
      <input
        type="text"
        value={addTask.title}
        onChange={e => setAddTask({...addTask, title: e.target.value})}
      />
      <button value={addTask.codeLanguage} onClick={e => setAddTask({...addTask, codeLanguage: e.target.value})}>HTML</button>
      <button onClick={handleSubmit}>Add</button>
    </div>
  )
}

export default AddTask