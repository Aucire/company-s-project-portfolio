import { useState } from "react"
import "./add.css"


const Add = ({ addedProjects }) => {

    const [addedpro, setAddedpro] = useState("")
    const [addedCat, setAddedCat] = useState("")
    const [submit, setSubmit] = useState(false)
    const [added, setAdded] = useState([])

    const handleClick = () => {
        if (!addedCat || !addedpro) { return }
        setSubmit(true);
        addedProjects(addedCat, addedpro)

        setAdded([...added, { addedCat, addedpro }])


        setAddedCat("")
        setAddedpro("")
    }

    return (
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

            {submit && added.length > 0 && (
                <div id="add">
                    <h2>Added Project</h2>
                    <ul>
                        {added.map((pro,index)=> (
                            <li key={index}>{pro.addedCat} : {pro.addedpro}</li>
                        ))}
                    </ul>
                </div>
            )}
        </>
    )
}
export default Add