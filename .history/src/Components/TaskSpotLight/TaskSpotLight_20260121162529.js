
import "./TaskSpotLight.css"

import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { Task } from "../Task/Task"
import { Pending } from "../Pending/Pending"
import { Finish } from "../Finish/Finish"
function TaskSpotLight({ task  }){

  return(
    <div className="taskSpotLight">
      <SortableContext items={task} strategy={verticalListSortingStrategy}>
      {task.map((task) => (
       <Task id={task.id} title={task.title} key={task.id} codeLanguage={task.codeLanguage}/>
      ))}
      {task.map((task) => (
       <Pending id={task.id} title={task.title} key={task.id} codeLanguage={task.codeLanguage}/>
      ))}
      {task.map((task) => (
       <Finish id={task.id} title={task.title} key={task.id} codeLanguage={task.codeLanguage}/>
      ))}
      </SortableContext>
    </div>
  )
}

export default TaskSpotLight