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
      <button value="HTML"onClick={() => setAddTask({...addTask, codeLanguage: "HTML"})}>HTML</button>
      <button value="CSS"onClick={() => setAddTask({...addTask, codeLanguage: "CSS"})}>CSS</button>
      <button value="JAVASCRIPT"onClick={() => setAddTask({...addTask, codeLanguage: "JAVASCRIPT"})}>JAVASCRIPT</button>
      <button value="REACT"onClick={() => setAddTask({...addTask, codeLanguage: "REACT"})}>REACT</button>
      <button onClick={handleSubmit}>Add</button>
    </div>
  )
}

export default AddTask