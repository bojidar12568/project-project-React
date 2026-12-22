import { useState } from "react";

import NewProject from "./components/NewProject";
import NoProjectSelected from "./components/NoProjectSelected";
import SideBar from "./components/SideBar";
import SelectedProject from "./components/SelectedProject";
import { Values } from "./store/TasksContext";

export default function App () {
  const [selectedView, setSelectedView] = useState('none')
  const [projects, setProject] = useState([])
  const [tasks, setTasks] = useState([])

  function saveNewList (title, des, date) {
    setProject(old => [...old, {title: title, description: des, date: date, id: Math.random()}])
  }

  function addTasks (task) {
  setTasks(old => [...old,{task: task , taskItemID: selectedView, id:Math.random() }])
  }

  function handleStartAdd () {
  setSelectedView('added')
  }

  function closeProjectM () {
  setSelectedView('none')
  }

  function selectProjectM (id) {
    setSelectedView(id)
  }

  function deleateBtnProject (id) {
    setSelectedView('none')
    setProject(project => project.filter((project) => project.id !== id))
  }

  function deleateBtnTask (id) { 
    setTasks(task => task.filter((tasks) => tasks.id !== id))

  }

  const projectTasks = tasks.filter(task => task.taskItemID === selectedView)

  const selectedProject = projects.find((project) => project.id === selectedView)


  const usedValues = {
    projectTasks: projectTasks,
    deleateBtnTask: deleateBtnTask,
    addTasks: addTasks
  }

  let showOnScrean;

if (selectedView === 'added') {
   showOnScrean = <NewProject saveNewList={saveNewList} closeProjectM = {closeProjectM}  />
} else if (selectedView === 'none') {
   showOnScrean = <NoProjectSelected showProjectM= {handleStartAdd}/>
} else {
   showOnScrean = (
   <Values value={usedValues}>
   <SelectedProject projects = {selectedProject} deleateBtnProject = {deleateBtnProject}   />
  </Values>)
}

  return (
    <>
      <section className="leftBar">
        <SideBar projects={projects} selectProjectM= {selectProjectM} showProjectM = {handleStartAdd} closeProjectM = {closeProjectM} selectedView = {selectedView}/>
      </section>
      
      <section id="section1" className="noProjectPlaysment">
        {showOnScrean}
      </section>

    </>
  )
}