import { useEffect, useState } from "react"

function TaskSpotLight({ task  }){

  const [todo, setTodo] = useState({
    task: "",
    codeLanguage: ""
  })


  useEffect(() =>{
        setTodo({
          task,
          codeLanguage,
        })
}, [task, codeLanguage])

  return(
    <div>Column</div>
  )
}

export default TaskSpotLight