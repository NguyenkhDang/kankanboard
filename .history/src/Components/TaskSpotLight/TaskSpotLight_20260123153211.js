import "./TaskSpotLight.css"
import { useDroppable } from "@dnd-kit/core"
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { Task } from "../Task/Task"
import { Pending } from "../Pending/Pending"
import { Finish } from "../Finish/Finish"

// Column wrapper
const Column = ({ id, title, className, items, children }) => {
  const { setNodeRef } = useDroppable({ id })

  return (
    <div ref={setNodeRef} className={`column ${className}`}>
      <h1>{title}</h1>
      <SortableContext items={items} strategy={verticalListSortingStrategy}>
        {children}
      </SortableContext>
    </div>
  )
}

function TaskSpotLight({ task, onDeleteTask }) {
  const todo = task.filter(e => e.status === "todo")
  const pending = task.filter(e => e.status === "pending")
  const finish = task.filter(e => e.status === "finish")

  return (
    <div className="taskSpotLight">
      <Column className="todo-column" id="todo" title="To Do" items={todo.map(e => e.id)}>
        {todo.map(task => (
          <Task
            key={task.id}
            id={task.id}
            title={task.title}
            codeLanguage={task.codeLanguage}
            onDelete={onDeleteTask}
          />
        ))}
      </Column>

      <Column className="pending-column" id="pending" title="Pending" items={pending.map(e => e.id)}>
        {pending.map(task => (
          <Pending
            key={task.id}
            id={task.id}
            title={task.title}
            codeLanguage={task.codeLanguage}
            onDelete={onDeleteTask}
          />
        ))}
      </Column>

      <Column className="finish-column" id="finish" title="Finish" items={finish.map(e => e.id)}>
        {finish.map(task => (
          <Finish
            key={task.id}
            id={task.id}
            title={task.title}
            codeLanguage={task.codeLanguage}
            onDelete={onDeleteTask}
          />
        ))}
      </Column>
    </div>
  )
}

export default TaskSpotLight
