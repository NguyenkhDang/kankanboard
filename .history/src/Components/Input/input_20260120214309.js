import React from 'react'
import { useState } from "react"
import "./input.css"

const Input = ({onSubmit}) => {

  const [Input, setInput] = useState("")

  const handleSubmit = () =>{
    if(!Input) return

    onSubmit(input)
    setInput("")
  }
  return (
    <div>
      <input 
        type='text'
        value={input} 
        onChange={e => setInput(e.target.value)}
      />
      <button onClick={handleSubmit}>Add</button>
    </div>
  )
}

export default Input
