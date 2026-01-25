
import "./TaskSpotLight.css"
import { useDroppable } from "@dnd-kit/core"
import {  horizontalListSortingStrategy, SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { Task } from "../Task/Task"
import { Pending } from "../Pending/Pending"
import { Finish } from "../Finish/Finish"

const Column = ({ id, title, className, items, children }) => {
  const { setNodeRef } = useDroppable({ id })

  return (
    <div ref={setNodeRef} className={`column ${className}`}>
      <h1>{title}</h1>
      <SortableContext items={items} strategy={horizontalListSortingStrategy}>
        {children}
      </SortableContext>
    </div>
  )
}
function TaskSpotLight({ task, onDeleteTask  }){

  const todo = task.filter(e => e.status === "todo")
  const pending = task.filter(e => e.status === "pending")
  const finish = task.filter(e => e.status === "finish")

  return(
    <div className="taskSpotLight">
      <div>
        <Column className="column todo-column" id="todo" title="To Do" items={todo.map(e => e.id)}>
          <SortableContext items={todo.map(e => e.id)} strategy={verticalListSortingStrategy}>
          {todo.map((task) => (
            <Task id={task.id} title={task.title} key={task.id} codeLanguage={task.codeLanguage} onDelete={onDeleteTask}/>
          ))}
          </SortableContext>
        </Column>
      </div>



      <div>
        <Column className="column pending-column" id="pending" title="Pending" items={pending.map(e => e.id)}>
          <SortableContext items={pending.map(e => e.id)} strategy={verticalListSortingStrategy}>
          {pending.map((task) => (
            <Pending id={task.id} title={task.title} key={task.id} codeLanguage={task.codeLanguage} onDelete={onDeleteTask}/>
          ))}
          </SortableContext>
        </Column>
      </div>


      <div>
        <Column className="column finish-column" id="finish" title="Finish" items={finish.map(e => e.id)}>
          <SortableContext items={finish.map(e => e.id)} strategy={verticalListSortingStrategy}>
          {finish.map((task) => (
            <Finish id={task.id} title={task.title} key={task.id} codeLanguage={task.codeLanguage} onDelete={onDeleteTask}/>
          ))}
          </SortableContext>
        </Column>
      </div>
    </div>
  )
}

export default TaskSpotLight