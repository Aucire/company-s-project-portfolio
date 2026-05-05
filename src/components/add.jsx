import { useState } from "react"
import "./add.module.css"


const Add =({addedProjects})=> {

    const [addedpro, setAddedpro] = useState("")
    const [addedCat, setAddedCat] = useState("")
    const [submit, setSubmit] = useState(false)

    const handleClick=()=>{
        if(!addedCat || !addedpro){return}
        setSubmit(true);
        addedProjects(addedCat,addedpro)
    }

    return(
        <>
            <h2>Add A Project To The Collection</h2>
            <form>
                <label htmlFor="cat">Project Category</label><br />
                <input
                    type="text"
                    id="cat"
                    value={addedCat}
                    onChange={event => setAddedCat(event.target.value)}
                /><br />
                <label htmlFor="name">The Project</label><br />
                <input
                    type="text"
                    id="name"
                    value={addedpro}
                    onChange={event => setAddedpro(event.target.value)}
                />
            </form>
            <button onClick={handleClick}>Add Project</button>

            {submit && (
                <div>
                    <h2>Added Project</h2>
                    <p>{addedCat}</p>
                    <span>{addedpro}</span>
                </div>
            )}
        </>
    )
}
export default Add