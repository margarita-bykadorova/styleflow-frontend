import React from "react";
import { useParams } from "react-router-dom";
import { getPage } from "../../api";
import StructurePanel from "./StructurePanel";
import CanvasPanel from "./CanvasPanel";
import PropertiesPanel from "./PropertiesPanel";
import { nanoid } from "nanoid";

export default function Editor() {
  const { id } = useParams();
  const [page, setPage] = React.useState(null);
  const sections = page?.data?.sections ?? [];
  const [selected, setSelected] = React.useState(null);

  async function loadPage(id) {
    const data = await getPage(id);
    if (!data) {
      return;
    }
    setPage(data);
  }

  React.useEffect(() => {
    loadPage(id);
  }, [id])

  if (!page) {
    return <p>Loading page…</p>
  }

  function handleSelect(selection) {
    setSelected(selection)
  }

  function handleAddSection() {
    let section = {
      id: nanoid(),
      className: "section",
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
  }

  function handleAddElement(sectionId) {
    const newElement = {
      id: nanoid(),
      type: "p",
      className: "element",
      content: "no content yet",
      styles: {},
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

    setSelected(prevSelected => {
      if (
        !prevSelected ||
        prevSelected.id === sectionId ||
        prevSelected.sectionId === sectionId
      ) {
        return null;
      }
      return prevSelected;
    });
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

    setSelected(prevSelected => {
      if (
        !prevSelected || prevSelected.id === elementId
      ) {
        return null;
      }
      return prevSelected;
    })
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

      return { ...prev, data: { ...prev.data, sections: updatedSections } };
    });
  }

  return (
    <div className="editor-page">
      <div className="editor-topbar">
        <h2>{page.name}</h2>
      </div>

      <div className="editor-screen">
        <StructurePanel
          sections={sections}
          selected={selected}
          onSelect={handleSelect}
          onAddElement={handleAddElement}
          onAddSection={handleAddSection}
          onDeleteSection={handleDeleteSection}
          onDeleteElement={handleDeleteElement}
          onMoveSection={handleMoveSection}
          onMoveElement={handleMoveElement}
        />
        <CanvasPanel sections={sections} selected={selected} onSelect={handleSelect} />
        <PropertiesPanel page={page} selected={selected} />
      </div>
    </div>
  )
}