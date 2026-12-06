import { useState } from "react";

import NewProject from "./components/NewProject";
import NoProjectSelected from "./components/NoProjectSelected";
import SideBar from "./components/SideBar";
import SelectedProject from "./components/SelectedProject";

export default function App () {
  const [showProjectMenu, setShowProjectMenu] = useState('none')
  const [projects, setProject] = useState([])

  function saveNewList (title, des, date) {
    setProject(old => [...old, {title: title, description: des, date: date, id: Math.random()}])
  }
  
  function showProjectM () {
  setShowProjectMenu('added')
  }

  function closeProjectM () {
  setShowProjectMenu('none')
  }

  function selectProjectM (id) {
    setShowProjectMenu(id)
  }

const selectedProject = projects.find((project) => project.id === showProjectMenu);
  return (
    <>
      <section className="leftBar">
        <SideBar projects={projects} selectProjectM= {selectProjectM} showProjectM = {showProjectM} closeProjectM = {closeProjectM}/>
      </section>
      
      <section id="section1" className="noProjectPlaysment">
        {showProjectMenu === 'added' ? <NewProject saveNewList={saveNewList} closeProjectM = {closeProjectM}  /> :
         showProjectMenu === 'none' ? <NoProjectSelected showProjectM= {showProjectM}/>:
          <SelectedProject projects = {selectedProject}/> }
        
      </section>

    </>
  )
}