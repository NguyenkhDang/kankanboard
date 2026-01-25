import React from 'react'
import { useState } from "react"
import "./input.css"

export const input = ({onSubmit}) => {

  const [input, setInput] = useState("")

  const handleSubmit = () =>{
    if(!input) return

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
      <button style={{
    display: "inline-block",
    background: "red",
    color: "white",
    padding: "10px",
    border: "1px solid black"
  }} onClick={handleSubmit}>Add</button>
    </div>
  )
}
