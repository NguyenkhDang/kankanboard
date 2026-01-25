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

  const onChange = (e) =>{
    setAddTask({title: e.target.value})
  }

  return (
    <div>
      <input
        type="text"
        value={addTask}
        onChange={onChange}
      />
      <button onClick={handleSubmit}>Add</button>
    </div>
  )
}

export default AddTask