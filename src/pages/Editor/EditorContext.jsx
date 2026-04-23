import React from "react"
import { AuthContext } from "../../context/AuthContext"
import { getPage, updatePage } from "../../api"
import { nanoid } from "nanoid"

const EditorContext = React.createContext()
export { EditorContext }

export default function EditorContextProvider({ children, pageId }) {
  const { authRequest } = React.useContext(AuthContext)
  const [page, setPage] = React.useState(null);
  const sections = page?.data?.sections ?? [];
  const [selected, setSelected] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  async function loadPage(pageId) {
    if (!pageId) return;

    setLoading(true);
    setError(null);

    const result = await authRequest((token) => getPage(pageId, token));

    if (result.error?.status === 404) {
      setPage(null);
      setError("not_found");
      setLoading(false);
      return;
    }

    if (result.error) {
      setPage(null);
      setError("failed");
      setLoading(false);
      return;
    }

    const data = result.data;
    data.data = data.data ?? {};
    data.data.styles = data.data.styles ?? {};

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

  function handleSelect(selection) {
    setSelected(selection)
  }

  function getNextSectionClassName(sections) {
    let max = 0

    sections.forEach(section => {
      const name = section.className || ""

      if (name.startsWith("section-")) {
        const numberPart = name.replace("section-", "")
        const number = Number(numberPart)

        if (!isNaN(number) && number > max) {
          max = number
        }
      }
    })

    return `section-${max + 1}`
  }

  function getNextElementClassName(sections) {
    let max = 0

    sections.forEach(section => {
      const elements = section.elements || []

      elements.forEach(element => {
        const name = element.className || ""

        if (name.startsWith("element-")) {
          const numberPart = name.replace("element-", "")
          const number = Number(numberPart)

          if (!isNaN(number) && number > max) {
            max = number
          }
        }
      })
    })

    return `element-${max + 1}`
  }

  function handleAddSection() {
    const section = {
      id: nanoid(),
      className: getNextSectionClassName(sections),
      layoutType: "block",
      styles: {},
      elements: []
    }
    setPage(prev => ({
      ...prev,
      data: {
        ...prev.data,
        sections: [...(prev.data.sections ?? []), section],
      },
    }));
    setSelected({ type: "section", id: section.id })
  }

  function getDefaultAttrs(type) {
    if (type === "a") return { href: "" }
    if (type === "img") return { src: "", alt: "" }
    if (type === "input") return { type: "text", placeholder: "" }
    return {}
  }

  function handleAddElement(sectionId, type) {
    const newElement = {
      id: nanoid(),
      type,
      className: getNextElementClassName(sections),
      content: "",
      styles: {},
      attrs: getDefaultAttrs(type)
    };

    setPage((prev) => ({
      ...prev,
      data: {
        ...prev.data,
        sections: (prev.data.sections ?? []).map((section) =>
          section.id === sectionId
            ? { ...section, elements: [...(section.elements ?? []), newElement] }
            : section
        ),
      },
    }));
    setSelected({ type: "element", id: newElement.id, sectionId })
  }

  function handleDeleteSection(sectionId) {
    const confirmed = window.confirm("Are you sure you want to delete this section?")
    if (!confirmed) {
      return;
    }

    setPage(prev => ({
      ...prev,
      data: {
        ...prev.data,
        sections: (prev.data.sections ?? []).filter(
          section => section.id !== sectionId
        ),
      },
    }));

    setSelected(null);
  }

  function handleDeleteElement(sectionId, elementId) {
    const confirmed = window.confirm("Are you sure you want to delete this element?")
    if (!confirmed) {
      return;
    }

    setPage(prev => ({
      ...prev,
      data: {
        ...prev.data,
        sections: (prev.data.sections ?? []).map(section =>
          section.id === sectionId
            ? {
              ...section,
              elements: (section.elements ?? []).filter(
                element => element.id !== elementId
              )
            }
            : section
        )
      }
    }))

    setSelected(null)
  }

  function handleMoveSection(sectionId, direction) {
    setPage(prev => {
      const prevSections = prev?.data?.sections ?? []
      const i = prevSections.findIndex(section => section.id === sectionId)
      if (i === -1) return prev;

      const targetIndex = i + (direction === "up" ? -1 : 1)
      if (targetIndex < 0 || targetIndex >= prevSections.length) return prev

      const updated = [...prevSections]
      const [movedSection] = updated.splice(i, 1)
      updated.splice(targetIndex, 0, movedSection)

      return ({
        ...prev,
        data: { ...prev.data, sections: updated }
      })
    })
  }

  function handleMoveElement(sectionId, elementId, direction) {
    setPage(prev => {
      const prevSections = prev?.data?.sections ?? []
      const sectionIndex = prevSections.findIndex(section => section.id === sectionId)
      if (sectionIndex === -1) return prev;

      const sourceSection = prevSections[sectionIndex]
      const elements = sourceSection?.elements ?? []
      const i = elements.findIndex(element => element.id === elementId)
      if (i === -1) return prev;

      let targetSectionIndex = sectionIndex
      let insertIndex = i + (direction === "up" ? -1 : 1)

      // check if the element jumps across sections
      if (insertIndex < 0) {
        if (sectionIndex === 0) return prev;
        targetSectionIndex = sectionIndex - 1
        const targetElements = prevSections[targetSectionIndex]?.elements ?? []
        insertIndex = targetElements.length
      } else if (insertIndex >= elements.length) {
        if (sectionIndex >= prevSections.length - 1) return prev
        targetSectionIndex = sectionIndex + 1
        insertIndex = 0
      }

      // if same section, reorder inside one array
      if (targetSectionIndex === sectionIndex) {
        const updatedElements = [...elements]
        const [movedElement] = updatedElements.splice(i, 1)
        updatedElements.splice(insertIndex, 0, movedElement)

        const updatedSections = prevSections.map((section, idx) =>
          idx === sectionIndex ? { ...section, elements: updatedElements } : section
        )
        return { ...prev, data: { ...prev.data, sections: updatedSections } };
      }

      // cross-section: update source and target
      const targetSection = prevSections[targetSectionIndex]
      const targetElements = targetSection?.elements ?? []

      const sourceUpdated = [...elements]
      const [movedElement] = sourceUpdated.splice(i, 1)

      const targetUpdated = [...targetElements]
      targetUpdated.splice(insertIndex, 0, movedElement)

      const updatedSections = prevSections.map((section, idx) => {
        if (idx === sectionIndex) return { ...section, elements: sourceUpdated }
        if (idx === targetSectionIndex) return { ...section, elements: targetUpdated }
        return section;
      });

      setSelected(prevSelected => {
        if (prevSelected?.type !== "element") return prevSelected
        if (prevSelected.id !== elementId) return prevSelected
        return { ...prevSelected, sectionId: targetSection.id }
      });

      return { ...prev, data: { ...prev.data, sections: updatedSections } };
    });
  }

  function handleUpdatePage(patch) {
    setPage(prev => ({
      ...prev,
      data: {
        ...prev.data,
        ...patch
      }
    }))
  }

  function handleUpdateSection(sectionId, patch) {
    setPage(prev => ({
      ...prev,
      data: {
        ...prev.data,
        sections: (prev.data.sections ?? []).map(
          section => section.id === sectionId
            ? { ...section, ...patch }
            : section
        )
      }
    }))
  }

  function handleUpdateElement(sectionId, elementId, patch) {
    setPage(prev => ({
      ...prev,
      data: {
        ...prev.data,
        sections: (prev.data.sections ?? []).map(
          section => section.id === sectionId
            ? {
              ...section,
              elements: (section.elements ?? []).map(element =>
                element.id === elementId
                  ? { ...element, ...patch }
                  : element)
            }
            : section
        )
      }
    }))
  }

  async function handleSavePage() {
    if (!page?.id) return false

    const result = await authRequest((token) => updatePage(page.id, page, token));
    return !result.error
  }

  return (
    <EditorContext.Provider value={{
      page,
      setPage,
      loading,
      error,
      sections,
      selected,
      handleSelect,
      handleAddElement,
      handleAddSection,
      handleDeleteSection,
      handleDeleteElement,
      handleMoveSection,
      handleMoveElement,
      handleUpdatePage,
      handleUpdateSection,
      handleUpdateElement,
      handleSavePage
    }}
    >
      {children}
    </EditorContext.Provider>
  )
}
