import React from 'react'
import './App.css'
import { getPages, createPage, deletePage } from "./api.js"
import CreatePageModal from "./CreatePageModal"

function App() {
  const [pages, setPages] = React.useState([])
  const [pageId, setPageId] = React.useState(null)
  const [modalIsOpen, setModalIsOpen] = React.useState(false)

  //const currentPage = pages.find(page => page.id === pageId)

  async function loadPages() {
  const data = await getPages();
  if (!data) {
    return;
  }
  setPages(data);
}

  React.useEffect(() => {
    loadPages();
  }, []);

  async function handleDelete(id){
    const confirmed = window.confirm("Are you sure you want to delete this page?")
    if (!confirmed) {
      return;
    }
    await deletePage(id);
    await loadPages();
  }

  const pageElements = pages.map(page=>{
    return(
      <article key={page.id}>
        <h3>{page.name}</h3>
        <button className='open-button'>Open</button>
        <button className='delete-button' onClick={() => handleDelete(page.id)}>Delete</button>
      </article>
    )
  })

  function closeModal(){
    setModalIsOpen(false)
  }

  function openModal(){
    setModalIsOpen(true)
  }

  async function createNewPage(name){
    const result = await createPage(name)
    if (!result) {
      return;
    }
    setPageId(result.id);
    closeModal();
    await loadPages();
  }

  return (
    <main>

      <header>
        <h1>CSS Visual Page Designer</h1>
      </header>

      <section className='dashboard'>
        <h2>My Pages</h2>

        <CreatePageModal isOpen={modalIsOpen} onClose={closeModal} onCreate={createNewPage} />

        <div className="container">
          <article onClick={openModal}>
            <h3>Create a new page</h3>
          </article>
          {pages.length === 0
            ? <p>No pages yet. Create your first page.</p>
            : pageElements
          }
        </div>

      </section>

    </main>
  )
}

export default App