
import "./TaskSpotLight.css"
import { DndContext, useDroppable } from "@dnd-kit/core"
import {  SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { Task } from "../Task/Task"
import { Pending } from "../Pending/Pending"
import { Finish } from "../Finish/Finish"


function TaskSpotLight({ task, onDeleteTask  }){
   
  const handleDragEnd = event =>{
    const {active, over} = event;

    if(!over || active.id === over.id) return;

  }

  const todo = task.filter(e => e.status === "todo")
  const pending = task.filter(e => e.status === "pending")
  const finish = task.filter(e => e.status === "finish")

  function MultipleDroppable(props) {
    const {setNodeRef: setTodoDropperRef} = useDroppable({
      id: "todo"
    });
    const {setNodeRef: setPendingDropperRef} = useDroppable({
      id: "pending"
    })
    const {setNodeRef: setFinishDropperRef} = useDroppable({
      id: "finish"
    })
  }
  return(
    <div className="taskSpotLight">
      <DndContext onDragEnd={handleDragEnd}>
        <div className="column todo-column" ref={setTodoDropperRef}>
            <h1>To do</h1>
              <SortableContext items={todo.map(e => e.id)} strategy={verticalListSortingStrategy}>
              {todo.map((task) => (
                <Task id={task.id} title={task.title} key={task.id} codeLanguage={task.codeLanguage} onDelete={onDeleteTask}/>
              ))}
              </SortableContext>
        </div>


        <div className="column pending-column" ref={setPendingDropperRef}>
            <h1>Pending</h1>
              <SortableContext items={pending.map(e => e.id)} strategy={verticalListSortingStrategy}>
              {pending.map((task) => (
                <Pending id={task.id} title={task.title} key={task.id} codeLanguage={task.codeLanguage} onDelete={onDeleteTask} />
              ))}
              </SortableContext>
        </div>


        <div className="column finish-column" ref={setFinishDropperRef}>
            <h1>Finish</h1>
              <SortableContext items={finish.map(e => e.id)} strategy={verticalListSortingStrategy}>
              {finish.map((task) => (
                <Finish id={task.id} title={task.title} key={task.id} codeLanguage={task.codeLanguage} onDelete={onDeleteTask}/>
              ))}
              </SortableContext>
        </div>

      </DndContext>
    </div>
  )
}

export default TaskSpotLight