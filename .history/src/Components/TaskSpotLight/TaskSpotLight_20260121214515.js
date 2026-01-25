
import "./TaskSpotLight.css"

import {  SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { Task } from "../Task/Task"
import { Pending } from "../Pending/Pending"
import { Finish } from "../Finish/Finish"
function TaskSpotLight({ task  }){

  const todo = task.filter(e => e.status === "todo")
  const pending = task.filter(e => e.status === "pending")
  const finish = task.filter(e => e.status === "finish")

  return(
    <div className="taskSpotLight">
      <div>
        <h1>To Do</h1>
        <div>
        <SortableContext items={todo.map(e => e.id)} strategy={verticalListSortingStrategy}>
        {todo.map((task) => (
          <Task id={task.id} title={task.title} key={task.id} codeLanguage={task.codeLanguage}/>
        ))}
        </SortableContext>
        </div>
      </div>
      <div>
        <div>
          <h1>Pending</h1>
          <div>
            <SortableContext items={pending.map(e => e.id)} strategy={verticalListSortingStrategy}>
            {pending.map((task) => (
              <Pending id={task.id} title={task.title} key={task.id} codeLanguage={task.codeLanguage}/>
            ))}
        </SortableContext>
          </div>
        </div>
        <h1>Pending</h1>
        <SortableContext items={pending.map(e => e.id)} strategy={verticalListSortingStrategy}>
        {pending.map((task) => (
          <Pending id={task.id} title={task.title} key={task.id} codeLanguage={task.codeLanguage}/>
        ))}
        </SortableContext>
      </div>
      <div>
        <h1>Finish</h1>
        <SortableContext items={finish.map(e => e.id)} strategy={verticalListSortingStrategy}>
        {finish.map((task) => (
          <Finish id={task.id} title={task.title} key={task.id} codeLanguage={task.codeLanguage}/>
        ))}
        </SortableContext>
      </div>
    </div>
  )
}

export default TaskSpotLight