import Tasks from "./Tasks";

export default function SelectedProject ({projects, deleateBtnProject }) {
    

    return (
        <div>
            <button onClick={() => deleateBtnProject(projects.id)}>Delete</button>
        <h1>{projects.title}</h1>
        <p>{projects.description}</p>
        <p>{projects.date}</p>

        <Tasks/>
        </div>
    )
}