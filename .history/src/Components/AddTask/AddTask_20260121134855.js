import { useState } from "react"

const AddTask = ({ onSubmit }) => {
  const [value, setValue] = useState({
    title: "",
    codeLanguage: ""
  })

  const handleSubmit = () => {
    if (!value) return
    onSubmit(value)
    setValue("")
  }

  return (
    <div>
      <input
        type="text"
        value={value}
        onChange={e => setValue(...AddTask, title, e.target.value)}
      />
      <button onClick={handleSubmit}>Add</button>
    </div>
  )
}

export default AddTask