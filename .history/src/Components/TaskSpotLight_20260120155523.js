import { useEffect, useState } from "react"
import "../CSS/TaskSpotLight.css"

import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
function TaskSpotLight({ task  }){



  return(
    <div>
      <SortableContext items={task} strategy={verticalListSortingStrategy}>
      {task.map((task) => (
        <div key={task.id}>{task.title}</div>
      ))}
      </SortableContext>
    </div>
  )
}

export default TaskSpotLight