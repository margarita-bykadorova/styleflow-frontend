import React from 'react'
import { useNavigate } from 'react-router-dom'
import { getPages, createPage, deletePage } from "../../api.js"
import CreatePageModal from "../../components/CreatePageModal.jsx"

function Dashboard() {
  const [pages, setPages] = React.useState([])
  const [modalIsOpen, setModalIsOpen] = React.useState(false)
  const navigate = useNavigate()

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

  async function handleDeleteButton(id){
    const confirmed = window.confirm("Are you sure you want to delete this page?")
    if (!confirmed) {
      return;
    }
    await deletePage(id);
    await loadPages();
  }

  function handleOpenButton(id){
    navigate(`/pages/${id}`)
  }

  const pageElements = pages.map(page=>{
    return(
      <article key={page.id}>
        <h3>{page.name}</h3>
        <button className='open-button' onClick={() => handleOpenButton(page.id)}>Open</button>
        <button className='delete-button' onClick={() => handleDeleteButton(page.id)}>Delete</button>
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
    closeModal();
    navigate(`/pages/${result.id}`);
  }

  return (
      <section className='dashboard'>
        <h2>My Pages</h2>

        <CreatePageModal isOpen={modalIsOpen} onClose={closeModal} onCreate={createNewPage} />

        <div className="dashboard-container">
          <article className="create-card" onClick={openModal}>
            <h3>Create a new page</h3>
          </article>
          {pages.length === 0
            ? <p>No pages yet. Create your first page.</p>
            : pageElements
          }
        </div>

      </section>
  )
}

export default Dashboard