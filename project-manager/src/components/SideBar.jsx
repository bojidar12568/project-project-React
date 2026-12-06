export default function SideBar ({showProjectM,projects, selectProjectM, closeProjectM}) {
    return (
        <>
        <h1 onClick={closeProjectM}>Your Projects</h1>
        <button onClick={showProjectM}>+ Add Projects</button>
        <ul>
        {projects.map((list) => <li key={list.id}><button onClick= {() => selectProjectM(list.id)}>{list.title}</button></li>)}
        </ul>
        </>
    )
}