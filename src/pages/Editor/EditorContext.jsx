import React from "react"
import { AuthContext } from "../../context/AuthContext"
import { getPage, updatePage, uploadThumbnail } from "../../api"
import { insertNodeAt, getDropTarget, isDescendant } from "./utils/nodeDrag"
import { addClassStyle, updateClassStyle } from "./utils/classStyles"
import { applyAiStyleSuggestion, applyAiStructureSuggestion } from "./utils/aiSuggestions"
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
  const [originalPage, setOriginalPage] = React.useState(null)
  const [aiPage, setAiPage] = React.useState(null)
  const [aiPageBeforePatch, setAiPageBeforePatch] = React.useState(null)
  const [selected, setSelected] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  const page = aiPage ?? originalPage
  const nodes = page?.data?.children ?? [];
  const isAiSession = aiPage !== null

  // --- Load page ---

  React.useEffect(() => {
    if (!pageId) return;

    let cancelled = false;

    async function load() {
      setOriginalPage(null);
      setSelected(null);
      setError(null);
      setLoading(true);

      const result = await authRequest((token) => getPage(pageId, token));

      if (cancelled) return;

      if (result.error) {
        setOriginalPage(null);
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

      setOriginalPage(data);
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

  function setActivePage(value) {
    if (isAiSession) {
      setAiPage(value)
    } else {
      setOriginalPage(value)
    }
  }

  // --- AI session helpers ---

  function startAiSession() {
    if (!originalPage || aiPage) return

    setAiPageBeforePatch(null)
    setAiPage(structuredClone(originalPage))
  }

  function discardAiSession() {
    setAiPage(null)
    setAiPageBeforePatch(null)
  }

  function saveAiSession() {
    if (!aiPage) return

    setOriginalPage(aiPage)
    setAiPage(null)
    setAiPageBeforePatch(null)
  }

  function handlePreviewAiPatch(patch) {
    if (!aiPage || !patch) return

    setAiPageBeforePatch(aiPage)

    setAiPage((prev) => {
      if (!prev) return prev

      return applyAiStyleSuggestion(prev, patch)
    })
  }

  function handlePreviewAiStructure(structurePage) {
    if (!aiPage || !structurePage) return

    setAiPageBeforePatch(aiPage)

    setAiPage((prev) => {
      if (!prev) return prev

      return applyAiStructureSuggestion(prev, structurePage)
    })
  }

  function handleAcceptAiPatch() {
    setAiPageBeforePatch(null)
  }

  function handleRejectAiPatch() {
    if (!aiPageBeforePatch) return

    setAiPage(aiPageBeforePatch)
    setAiPageBeforePatch(null)
  }

  // --- Node actions ---

  function handleSelect(selection) {
    setSelected(selection)
  }

  function handleUpdateClassStyle(className, patch) {
    setActivePage((prev) => {
      if (!prev) return prev

      return updateClassStyle(prev, className, patch)
    })
  }

  function handleAddNode(parentId = null, nodeType, tag) {
    const newNode = createNode(nodes, nodeType, tag)

    setActivePage((prev) => {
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

    setActivePage((prev) => {
      if (!prev) return prev;

      const nextChildren = removeNode(prev.data.children ?? [], nodeId)

      return updatePageChildren(prev, nextChildren)
    })

    setSelected(null)
  }

  function handleUpdateNode(nodeId, patch) {
    setActivePage((prev) => {
      if (!prev) return prev;

      const nextChildren = updateNode(prev.data.children ?? [], nodeId, patch)

      return updatePageChildren(prev, nextChildren)
    })
  }

  function handleReorderNode(activeId, overId, dropPosition = "before") {
    if (!activeId || !overId || activeId === overId) return

    setActivePage((prev) => {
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
    setActivePage(prev => {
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

  async function handleSavePage(thumbnail = originalPage?.thumbnail ?? null) {
    if (!originalPage?.id) return false

    const pageToSave = { ...originalPage, thumbnail }
    const result = await authRequest((token) => updatePage(originalPage.id, pageToSave, token))

    if (!result.error && thumbnail) {
      setOriginalPage(prev => {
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
    if (!originalPage?.id) {
      return { data: null, error: { message: "Page is not loaded" } }
    }

    return authRequest((token) => uploadThumbnail(originalPage.id, file, token))
  }

  return (
    <EditorContext.Provider value={{
      originalPage,
      page,
      setPage: setActivePage,
      isAiSession,
      startAiSession,
      discardAiSession,
      saveAiSession,
      handlePreviewAiPatch,
      handlePreviewAiStructure,
      handleAcceptAiPatch,
      handleRejectAiPatch,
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
