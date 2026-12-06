export default function NoProjectSelected ({showProjectM}) {
    return(
        <>
        <img height='120px' src="https://static.vecteezy.com/system/resources/thumbnails/050/599/283/small/old-beige-open-book-with-abstract-text-light-birds-and-hearts-dark-academy-literature-thick-vintage-diary-color-illustration-vector.jpg" alt="book-image"/>
       <h1>No Project Selected </h1>
       <p>Select a project or get started with a new one</p>
       <button onClick={showProjectM}>Create new project</button>
        </>
    )
}