import React from "react"
import { AuthContext } from "../../context/AuthContext"
import { getPage, updatePage, uploadThumbnail } from "../../api"
import { insertNodeAt, getDropTarget, isDescendant } from "./utils/nodeDrag"
import { addClassStyle, updateClassStyle } from "./utils/classStyles"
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

  React.useEffect(() => {
    if (!pageId) return;

    let cancelled = false;

    async function load() {
      setPage(null);
      setSelected(null);
      setError(null);
      setLoading(true);

      const result = await authRequest((token) => getPage(pageId, token));

      if (cancelled) return;

      if (result.error) {
        setPage(null);
        setError(result.error.status === 404 ? "not_found" : "failed");
        setLoading(false);
        return;
      }

      const data = result.data;
      data.data = data.data ?? {};
      data.data.styles = data.data.styles ?? {};
      data.data.tw = data.data.tw ?? {};
      data.data.classStyles = data.data.classStyles ?? {};
      data.data.children = data.data.children ?? [];

      setPage(data);
      setLoading(false);
    }

    load();

    return () => {
      cancelled = true;
    };
    // Intentionally only depends on pageId.
    // authRequest can change after token refresh, but that should not reload the editor
    // and wipe unsaved local changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageId]);

  // --- Node actions ---

  function handleSelect(selection) {
    setSelected(selection)
  }

  function handleUpdateClassStyle(className, patch) {
    setPage((prev) => {
      if (!prev) return prev

      return updateClassStyle(prev, className, patch)
    })
  }

  function handleAddNode(parentId = null, nodeType, tag) {
    const newNode = createNode(nodes, nodeType, tag)

    setPage((prev) => {
      if (!prev) return prev;

      const currentChildren = prev.data.children ?? []
      const nextChildren = parentId
        ? addChild(currentChildren, parentId, newNode)
        : [...currentChildren, newNode]

      const nextPage = updatePageChildren(prev, nextChildren)

      return addClassStyle(nextPage, newNode.className)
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
      if (!prev) return prev;

      const nextChildren = removeNode(prev.data.children ?? [], nodeId)

      return updatePageChildren(prev, nextChildren)
    })

    setSelected(null)
  }

  function handleUpdateNode(nodeId, patch) {
    setPage((prev) => {
      if (!prev) return prev;

      const nextChildren = updateNode(prev.data.children ?? [], nodeId, patch)

      return updatePageChildren(prev, nextChildren)
    })
  }

  function handleReorderNode(activeId, overId, dropPosition = "before") {
    if (!activeId || !overId || activeId === overId) return

    setPage((prev) => {
      if (!prev) return prev;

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
    setPage(prev => {
      if (!prev) return prev;

      return {
        ...prev,
        data: {
          ...(prev.data ?? {}),
          ...patch
        }
      };
    });
  }

  async function handleSavePage(thumbnail = page?.thumbnail ?? null) {
    if (!page?.id) return false

    const pageToSave = { ...page, thumbnail }
    const result = await authRequest((token) => updatePage(page.id, pageToSave, token))

    if (!result.error && thumbnail) {
      setPage(prev => {
        if (!prev) return prev
        if (prev.thumbnail === thumbnail) return prev;

        return {
          ...prev,
          thumbnail,
        }
      })
    }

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
      handleUpdateClassStyle,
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
