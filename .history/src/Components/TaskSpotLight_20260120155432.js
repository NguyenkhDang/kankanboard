import { useEffect, useState } from "react"
import "../CSS/TaskSpotLight.css"

import { SortableContext } from "@dnd-kit/sortable"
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