import "./TaskSpotLight.css"
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { Task } from "../Task/Task"
import { Pending } from "../Pending/Pending"
import { Finish } from "../Finish/Finish"

function TaskSpotLight({ task, onDeleteTask }) {

  const todo = task.filter(e => e.status === "todo")
  const pending = task.filter(e => e.status === "pending")
  const finish = task.filter(e => e.status === "finish")

  return (
    <div className="taskSpotLight">

      <div className="column todo-column">
        <h1>To do</h1>
        <SortableContext
          items={todo.map(t => t.id)}
          strategy={verticalListSortingStrategy}
        >
          {todo.map(task => (
            <Task key={task.id} {...task} onDelete={onDeleteTask} />
          ))}
        </SortableContext>
      </div>

      <div className="column pending-column">
        <h1>Pending</h1>
        <SortableContext
          items={pending.map(t => t.id)}
          strategy={verticalListSortingStrategy}
        >
          {pending.map(task => (
            <Pending key={task.id} {...task} onDelete={onDeleteTask} />
          ))}
        </SortableContext>
      </div>

      <div className="column finish-column">
        <h1>Finish</h1>
        <SortableContext
          items={finish.map(t => t.id)}
          strategy={verticalListSortingStrategy}
        >
          {finish.map(task => (
            <Finish key={task.id} {...task} onDelete={onDeleteTask} />
          ))}
        </SortableContext>
      </div>

    </div>
  )
}

export default TaskSpotLight
