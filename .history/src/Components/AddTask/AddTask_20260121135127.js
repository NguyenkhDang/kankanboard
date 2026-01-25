import { useState } from "react"

const AddTask = ({ onSubmit }) => {
  const [addTask, setAddTask] = useState({
    title: "",
    codeLanguage: ""
  })

  const handleSubmit = () => {
    if (!addTask.title.trim()) return
    onSubmit(addTask)
    setAddTask("")
  }

  return (
    <div>
      <input
        type="text"
        value={addTask}
        onChange={e => setAddTask({...addTask, title: e.target.value})}
      />
      <button onClick={handleSubmit}>Add</button>
    </div>
  )
}

export default AddTask