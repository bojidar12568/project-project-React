export default function SideBar ({showProjectM,projects, selectProjectM, closeProjectM, selectedView}) {
    return (
        <>
        <h1 onClick={closeProjectM}>Your Projects</h1>
        <button onClick={showProjectM}>+ Add Projects</button>
        <ul>
        {projects.map((list) => <li key={list.id}><button className= {list.id === selectedView ? 'projectSelect' : undefined} onClick= {() => selectProjectM(list.id)}>{list.title}</button></li>)}
        </ul>
        </>
    )
}