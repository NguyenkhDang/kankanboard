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
    <div className="addTask">
      <div className="inputAndStatus">
        <div className="inputAndLanguages">
          <input
          type="text"
          value={addTask.title}
          onChange={e => setAddTask({...addTask, title: e.target.value})}
          />
          <div>
            <button onClick={() => 
              setAddTask({...addTask, codeLanguage: "HTML"})
              }>HTML</button>
            <button onClick={() => setAddTask({...addTask, codeLanguage: "CSS"})}>CSS</button>
            <button onClick={() => setAddTask({...addTask, codeLanguage: "JAVASCRIPT"})}>JAVASCRIPT</button>
            <button onClick={() => setAddTask({...addTask, codeLanguage: "REACT"})}>REACT</button>
            </div>
        </div>
        <select
          value={addTask.status}
          onChange={e =>
            setAddTask({...addTask, status: e.target.value })
          }>
          <option value={""}>Select Status</option>
          <option value={"todo"}>To Do</option>
          <option value={"pending"}>Pending</option>
          <option value={"finish"}>Finish</option>
        </select>
      </div>


      <button onClick={handleSubmit}>Add</button>
    </div>
  )
}

export default AddTask