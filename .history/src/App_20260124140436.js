import { useState } from "react"
import "./App.css"
import TaskSpotLight from "./Components/TaskSpotLight/TaskSpotLight";
import { closestCorners, DndContext, KeyboardSensor, PointerSensor, TouchSensor, useSensor, useSensors } from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import AddTask from "./Components/AddTask/AddTask"
function App() {


  const [task, setTask] = useState([
    {id: 1, title: "Add Test 1", codeLanguage: ["HTML"], status: "todo"},
    {id: 2, title: "Add Test 2", codeLanguage: ["CSS"], status: "pending"},
    {id: 3, title: "Add Test 3", codeLanguage: ["HTML"], status: "finish"}
  ])

  const addTask = title => {
    setTask(task => [
      ...task, 
      {
        id: task.length + 1,
        title: title.title,
        codeLanguage: title.codeLanguage,
        status: title.status}])
  }

  const handleDeleteTask = (id) =>{
    setTask(prev => prev.filter(task => task.id !== id))
  }

  const getTaskPos = id => task.findIndex(task => task.id === id)

  
  const handleDragEnd = ({ active, over }) => {
  if (!over) return

  setTask(tasks => {
    const activeTask = tasks.find(t => t.id === active.id)
    const activeIndex = tasks.findIndex(t => t.id === active.id)

    const overTask = tasks.find(t => t.id === over.id)
    const overStatus =
      over.data?.current?.status || over.id

    // Remove dragged task
    const updated = tasks.filter(t => t.id !== active.id)

    // Tasks in target column
    const targetTasks = updated.filter(t => t.status === overStatus)

    let newIndex

    if (overTask) {
      // Insert before the task you're hovering
      newIndex = updated.findIndex(t => t.id === over.id)
    } else {
      // Dropped into empty column → append
      const lastIndex = updated
        .map((t, i) => ({ t, i }))
        .filter(({ t }) => t.status === overStatus)
        .pop()

      newIndex = lastIndex ? lastIndex.i + 1 : updated.length
    }

    updated.splice(newIndex, 0, {
      ...activeTask,
      status: overStatus
    })

    return updated
  })
}



  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(TouchSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })

  )

  return (
    <div className='App'>
      <h1>My Task</h1>
      <DndContext sensors={sensors} onDragEnd={handleDragEnd}collisionDetection={closestCorners}>
        <AddTask onSubmit={ addTask }/>
        <TaskSpotLight task={task} onDeleteTask={handleDeleteTask}/>
      </DndContext>
    </div>
  )
}

export default App;