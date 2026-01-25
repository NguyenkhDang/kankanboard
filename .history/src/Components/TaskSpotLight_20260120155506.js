import { useEffect, useState } from "react"
import "../CSS/TaskSpotLight.css"

import { SortableContext } from "@dnd-kit/sortable"
function TaskSpotLight({ task  }){



  return(
    <div>
      <SortableContext items={task}>
      {task.map((task) => (
        <div key={task.id}>{task.title}</div>
      ))}
      </SortableContext>
    </div>
  )
}

export default TaskSpotLight