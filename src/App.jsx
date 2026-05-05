import { useState } from "react";
import "./App.css"
import List from "./components/list";
import Add from "./components/add";

const App = () => {
  const [selected, setSelected] = useState("All")
  const [projects,setProjects] = useState([
    { id: 1, name: "E-Commerce Platform Redesign", category: "Web Development" },
    { id: 2, name: "Corporate Brand Identity", category: "Design" },
    { id: 3, name: "Inventory Management System", category: "Web Development" },
    { id: 4, name: "Product Packaging Redesign", category: "Design" },
    { id: 5, name: "Customer Support Dashboard", category: "Web Development" },
    { id: 6, name: "Annual Report Layout", category: "Design" },
    { id: 7, name: "Social Media Campaign", category: "Marketing" },
    { id: 8, name: "SEO & Content Strategy", category: "Marketing" },
    { id: 9, name: "Real Estate Booking App", category: "Web Development" },
    { id: 10, name: "Email Marketing Automation", category: "Marketing" },
    { id: 11, name: "UI Component Library", category: "Design" },
    { id: 12, name: "Influencer Outreach Campaign", category: "Marketing" },
  ]);

  const handleAdded = (addedCat,addedpro) => {
    const newProject = {
      id: projects.length + 1,
      name: addedpro,
      category: addedCat
    }
    setProjects([...projects, newProject])
  }


  const filtered = selected === "All"
    ? projects
    : projects.filter(project => project.category === selected)

  return (
    <>
      <header>
        <h1>PROJECT PORTFOLIO</h1>
      </header>
      <main className="main-card">
        <section>
          <h2> Available Projects Collection </h2>
        </section>
        <section className="project-list" id="list">
          <List
            selected={selected}
            setSelected={setSelected}
          />          
          <ol>
            {filtered.map(item => (
              <>
                <li key={item.id}>{item.category}</li>
                <p>{item.name}</p>
              </>
            ))}
          </ol>

        </section>
        <section id="form">
          <Add
            addedProjects={handleAdded}/>
        </section>
      </main>

    </>
  )
}
export default App;