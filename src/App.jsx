import React from 'react'
import './App.css'

function App() {
  const [pages, setPages] = React.useState([])
  const [pageId, setPageId] = React.useState("")
  const currentPage = pages.find(page => page.id === pageId)

  React.useEffect(()=>{
    fetch("https://css-visual-page-designer-backend.onrender.com/pages")
      .then(response=>response.json())
      .then(data=>setPages(data))
  }, [])

  const pageElements = pages.map(page=>{
    return(
      <article key={page.id}>
        <h3>{page.name}</h3>
        <button className='edit-button'>Edit page</button>
        <button className='delete-button'>Delete page</button>
      </article>
    )
  })

  return (
    <main>
      <header>
        <h1>CSS Visual Page Designer</h1>
      </header>
      <section className='dashboard'>
        <h2>My Pages</h2>
        <div className="container">
          <article>
            <h3>Create a new page</h3>
          </article>
          {pageElements}
        </div>
      </section>
    </main>
  )
}

export default App