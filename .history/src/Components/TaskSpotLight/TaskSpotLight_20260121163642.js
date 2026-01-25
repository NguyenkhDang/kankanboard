
import "./TaskSpotLight.css"

import { horizontalListSortingStrategy, SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { Task } from "../Task/Task"
import { Pending } from "../Pending/Pending"
import { Finish } from "../Finish/Finish"
function TaskSpotLight({ task  }){

  const todo = task.filter(e => e.status === "todo")
  const pending = task.filter(e => e.status === "pending")
  const done = task.filter(e => e.status === "done")

  return(
    <div className="taskSpotLight">
      <SortableContext items={task} strategy={verticalListSortingStrategy}>
        <SortableContext items={task} strategy={horizontalListSortingStrategy}>
        <div>
          <h1>To Do</h1>
          {task.map((task) => (
            <Task id={task.id} title={task.title} key={task.id} codeLanguage={task.codeLanguage}/>
          ))}
        </div>
        <div>
          <h1>Pending</h1>
          {task.map((task) => (
            <Pending id={task.id} title={task.title} key={task.id} codeLanguage={task.codeLanguage}/>
      ))}
        </div>
        <div>
          <h1>Completed</h1>
          {task.map((task) => (
            <Finish id={task.id} title={task.title} key={task.id} codeLanguage={task.codeLanguage}/>
        ))}
        </div>
        </SortableContext>
      </SortableContext>
    </div>
  )
}

export default TaskSpotLight