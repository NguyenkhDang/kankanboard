import { useEffect, useState } from "react"
import "../CSS/TaskSpotLight.css"
function TaskSpotLight({ task  }){



  return(
    <div>
      {task.map((task) => (
        <div key={task.id}>{task.title}</div>
      ))}
    </div>
  )
}

export default TaskSpotLight