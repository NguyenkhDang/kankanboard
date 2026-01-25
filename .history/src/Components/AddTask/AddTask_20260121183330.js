import { useState } from "react"
import "./AddTask.css"
const AddTask = ({ onSubmit }) => {
  const [addTask, setAddTask] = useState({
    title: "",
    codeLanguage: [],
    status: ""
  })

  const handleSubmit = () => {
    if (!addTask.title.trim()) return
    onSubmit(addTask)
    setAddTask({
      title: "",
      codeLanguage: [],
      status: ""
    })
  }
  const toggleLanguage = lang => {
  setAddTask(prev => ({
    ...prev,
    codeLanguage: prev.codeLanguage.includes(lang)
      ? prev.codeLanguage.filter(l => l !== lang)
      : [...prev.codeLanguage, lang]
  }))
}


  return (
    <div>
      <input
        type="text"
        value={addTask.title}
        onChange={e => setAddTask({...addTask, title: e.target.value})}
      />
      {["HTML", "CSS", "JAVASCRIPT", "REACT"].map(lang => (
      <button
        key={lang}
        type="button"
        onClick={() => toggleLanguage(lang)}
        className={addTask.codeLanguage.includes(lang) ? "active" : ""}
      >
        {lang}
      </button>
      ))}
      <select 
        value={addTask.status}>
        <option onChange={() => setAddTask({...addTask, status: "todo"})}>To Do</option>
        <option onChange={() => setAddTask({...addTask, status: "pending"})}>Pending</option>
        <option onChange={() => setAddTask({...addTask, status: "finish"})}>Finish</option>
      </select>
      <button onClick={handleSubmit}>Add</button>
    </div>
  )
}

export default AddTask