import React from "react"
import { AuthContext } from "../../context/AuthContext"
import { getPage, updatePage, uploadThumbnail } from "../../api"
import { insertNodeAt, getDropTarget, isDescendant } from "./utils/nodeDrag"
import {
  updatePageChildren,
  findNodeById,
  findParentNode,
  createNode,
  addChild,
  removeNode,
  updateNode,
} from "./utils/nodeOperations"

const EditorContext = React.createContext()
export { EditorContext }

export default function EditorContextProvider({ children, pageId }) {
  const { authRequest } = React.useContext(AuthContext)
  const [page, setPage] = React.useState(null);
  const [selected, setSelected] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const nodes = page?.data?.children ?? [];

  // --- Load page ---

  async function loadPage(pageId) {
    if (!pageId) return;

    setLoading(true);
    setError(null);

    const result = await authRequest((token) => getPage(pageId, token));

    if (result.error) {
      setPage(null);
      setError(result.error.status === 404 ? "not_found" : "failed");
      setLoading(false);
      return;
    }

    const data = result.data;
    data.data = data.data ?? {};
    data.data.styles = data.data.styles ?? {};
    data.data.children = data.data.children ?? [];

    setPage(data);
    setLoading(false);
  }

  React.useEffect(() => {
    setPage(null);
    setSelected(null);
    setError(null)
    setLoading(true);
    loadPage(pageId);
  }, [pageId, authRequest]);

  // --- Node actions ---

  function handleSelect(selection) {
    setSelected(selection)
  }

  function handleAddNode(parentId = null, nodeType, tag) {
    const newNode = createNode(nodes, nodeType, tag)

    setPage((prev) => {
      const currentChildren = prev.data.children ?? []
      const nextChildren = parentId
        ? addChild(currentChildren, parentId, newNode)
        : [...currentChildren, newNode]

      return updatePageChildren(prev, nextChildren)
    })

    setSelected({ type: nodeType, id: newNode.id })
  }

  function handleDeleteNode(nodeId) {
    const confirmed = window.confirm(
      selected?.type === "section"
        ? "Delete this section and all its content?"
        : "Delete this element?"
    )
    if (!confirmed) return

    setPage((prev) => {
      const nextChildren = removeNode(prev.data.children ?? [], nodeId)

      return updatePageChildren(prev, nextChildren)
    })

    setSelected(null)
  }

  function handleUpdateNode(nodeId, patch) {
    setPage((prev) => {
      const nextChildren = updateNode(prev.data.children ?? [], nodeId, patch)

      return updatePageChildren(prev, nextChildren)
    })
  }

  function handleReorderNode(activeId, overId, dropPosition = "before") {
    if (!activeId || !overId || activeId === overId) return

    setPage((prev) => {
      const rootNodes = prev.data.children ?? []

      const dragged = findNodeById(rootNodes, activeId)
      const target = findNodeById(rootNodes, overId)
      const dropTarget = getDropTarget(rootNodes, overId, dropPosition)

      if (!dragged || !target || !dropTarget) return prev
      if (dragged.type === "section" && isDescendant(dragged, target.id)) return prev

      const withoutDragged = removeNode(rootNodes, activeId)
      const nextChildren = insertNodeAt(
        withoutDragged,
        dropTarget.parentId,
        dropTarget.index,
        dragged
      )

      return updatePageChildren(prev, nextChildren)
    })
  }

  // --- Page actions ---

  function handleUpdatePage(patch) {
    setPage(prev => ({
      ...prev,
      data: {
        ...(prev.data ?? {}),
        ...patch
      }
    }))
  }

  async function handleSavePage(thumbnail = page.thumbnail ?? null) {
    if (!page?.id) return false

    const pageToSave = { ...page, thumbnail }
    const result = await authRequest((token) => updatePage(page.id, pageToSave, token))

    return !result.error
  }

  async function handleUploadThumbnail(file) {
    if (!page?.id) {
      return { data: null, error: { message: "Page is not loaded" } }
    }

    return authRequest((token) => uploadThumbnail(page.id, file, token))
  }

  return (
    <EditorContext.Provider value={{
      page,
      setPage,
      loading,
      error,
      nodes,
      selected,
      findNodeById,
      findParentNode,
      handleSelect,
      handleAddNode,
      handleDeleteNode,
      handleUpdatePage,
      handleUpdateNode,
      handleReorderNode,
      handleSavePage,
      handleUploadThumbnail,
    }}
    >
      {children}
    </EditorContext.Provider>
  )
}
