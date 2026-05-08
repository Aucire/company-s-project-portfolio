
import "./list.css"

const List = ({ selected, setSelected }) => {

    const handleChange = (event) => {
        setSelected(event.target.value)
    }

    return (
        <section className="lists">
            <h3 id="hh3">Filter By Category;</h3>
            <select
                id="select"
                value={selected}
                onChange={handleChange}>
                <option value="All">All</option>
                <option value="Web Development">Web Development</option>
                <option value="Design">Design</option>
                <option value="Marketing">Marketing</option>
            </select>
        </section>
    )
}
export default List;