import { useRef } from "react"

export default function NewProject ({closeProjectM, saveNewList}) {
    
   const title = useRef()
   const des = useRef()
   const date = useRef()

   function saveProjects () {
    title.current.value
    des.current.value
    date.current.value

    if ( title.current.value === '' || des.current.value === '' || date.current.value === '') {
        return 
    }

    saveNewList(title.current.value, des.current.value, date.current.value)
   }
   
   
    
    return (
        <>
        <button onClick={closeProjectM}>Cancel</button>
        <button onClick={saveProjects} >Save</button>

        <p>
            <label>Title</label>
            <input ref={title} type="text"></input>
        </p>

        <p>
            <label>Description</label>
            <textarea ref ={des} ></textarea>
        </p>

       <p>
            <label>DUE Date</label>
            <input ref={date} type='date'></input>
       </p>
        </>
    )
}