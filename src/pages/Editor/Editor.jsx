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
      content: "",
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
        />
        <CanvasPanel sections={sections} selected={selected} onSelect={handleSelect} />
        <PropertiesPanel page={page} selected={selected} />
      </div>
    </div>
  )
}