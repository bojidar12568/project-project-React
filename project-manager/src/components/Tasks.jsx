import { useContext, useRef } from "react"
import { Values } from "../store/TasksContext"

export default function Tasks () {
    const task = useRef()
    
    function addTask () {
        task.current.value

        addTasks(task.current.value)
    }

    const {projectTasks, addTasks, deleateBtnTask} = useContext(Values)
    
    
    return (
    <div>
        <input ref={task} type="text" placeholder="type task"></input>
        <button onClick={addTask} >Add</button>
        
        <ul>
           {projectTasks.length > 0 ? projectTasks.map(tasks => <li key = {tasks.id}>{tasks.task}<button onClick={() => deleateBtnTask(tasks.id)}>Deleate</button></li>): <p>There is no task yet</p>}
           
        </ul>
    </div>
    )
}