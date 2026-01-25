import { useEffect, useState } from "react"
import "./TaskSpotLight.css"

import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { Task } from "../Task/Task"
function TaskSpotLight({ task  }){

  return(
    <div>
      <SortableContext items={task} strategy={verticalListSortingStrategy}>
      {task.map((task) => (
       <Task id={task.id} title={task.title} key={task.id} codeLanguage={task.codeLanguage}/>
      ))}
      </SortableContext>
    </div>
  )
}

export default TaskSpotLight