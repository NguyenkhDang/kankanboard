import "./TaskSpotLight.css"
import { DndContext } from "@dnd-kit/core"
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { Task } from "../Task/Task"
import { Pending } from "../Pending/Pending"
import { Finish } from "../Finish/Finish"

function TaskSpotLight({ task, onDeleteTask }) {

  const todo = task.filter(e => e.status === "todo")
  const pending = task.filter(e => e.status === "pending")
  const finish = task.filter(e => e.status === "finish")

  const handleTodoDragEnd = (event) => {
    const { active, over } = event
    if (!over || active.id === over.id) return
    console.log("Todo reorder:", active.id, over.id)
  }

  const handlePendingDragEnd = (event) => {
    const { active, over } = event
    if (!over || active.id === over.id) return
    console.log("Pending reorder:", active.id, over.id)
  }

  const handleFinishDragEnd = (event) => {
    const { active, over } = event
    if (!over || active.id === over.id) return
    console.log("Finish reorder:", active.id, over.id)
  }

  return (
    <div className="taskSpotLight">

      {/* TODO COLUMN */}
      <DndContext onDragEnd={handleTodoDragEnd}>
        <div className="column todo-column">
          <h1>To do</h1>
          <SortableContext
            items={todo.map(t => t.id)}
            strategy={verticalListSortingStrategy}
          >
            {todo.map(task => (
              <Task
                key={task.id}
                id={task.id}
                title={task.title}
                codeLanguage={task.codeLanguage}
                onDelete={onDeleteTask}
              />
            ))}
          </SortableContext>
        </div>
      </DndContext>

      {/* PENDING COLUMN */}
      <DndContext onDragEnd={handlePendingDragEnd}>
        <div className="column pending-column">
          <h1>Pending</h1>
          <SortableContext
            items={pending.map(t => t.id)}
            strategy={verticalListSortingStrategy}
          >
            {pending.map(task => (
              <Pending
                key={task.id}
                id={task.id}
                title={task.title}
                codeLanguage={task.codeLanguage}
                onDelete={onDeleteTask}
              />
            ))}
          </SortableContext>
        </div>
      </DndContext>

      {/* FINISH COLUMN */}
      <DndContext onDragEnd={handleFinishDragEnd}>
        <div className="column finish-column">
          <h1>Finish</h1>
          <SortableContext
            items={finish.map(t => t.id)}
            strategy={verticalListSortingStrategy}
          >
            {finish.map(task => (
              <Finish
                key={task.id}
                id={task.id}
                title={task.title}
                codeLanguage={task.codeLanguage}
                onDelete={onDeleteTask}
              />
            ))}
          </SortableContext>
        </div>
      </DndContext>

    </div>
  )
}

export default TaskSpotLight
