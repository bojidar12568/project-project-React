export default function SelectedProject ({projects}) {
    

    return (
        <div>
        <h1>{projects.title}</h1>
        <p>{projects.description}</p>
        <p>{projects.date}</p>
        </div>
    )
}