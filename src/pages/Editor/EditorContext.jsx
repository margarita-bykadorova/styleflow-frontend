import React from "react"
import { AuthContext } from "../../context/AuthContext"
import { getPage, updatePage } from "../../api"
import { nanoid } from "nanoid"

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

  // --- Helpers ---

  function findNodeById(nodes = [], nodeId) {
    for (const node of nodes) {
      if (node.id === nodeId) return node;

      if (node.type === "section") {
        const found = findNodeById(node.children ?? [], nodeId);
        if (found) return found;
      }
    }

    return null;
  }

  function findParentNode(nodes = [], nodeId, parent = null) {
    for (const node of nodes) {
      if (node.id === nodeId) return parent;

      if (node.type === "section") {
        const found = findParentNode(node.children ?? [], nodeId, node);
        if (found) return found;
      }
    }

    return null;
  }

  function getNextClassName(nodes = [], prefix) {
    let max = 0;

    function collect(list) {
      list.forEach((node) => {
        const name = node.className || "";

        if (name.startsWith(prefix)) {
          const num = Number(name.replace(prefix, ""));
          if (!isNaN(num) && num > max) {
            max = num;
          }
        }

        if (node.children) {
          collect(node.children);
        }
      });
    }

    collect(nodes);

    return `${prefix}${max + 1}`;
  }

  function getDefaultAttrs(tag) {
    if (tag === "a") return { href: "" };
    if (tag === "img") return { src: "", alt: "" };
    if (tag === "input") return { type: "text", placeholder: "" };
    return {};
  }

  function addChild(nodes = [], parentId, childNode) {
    return nodes.map((node) => {
      if (node.type === "section" && node.id === parentId) {
        return {
          ...node,
          children: [...(node.children ?? []), childNode],
        };
      }

      if (node.type === "section") {
        return {
          ...node,
          children: addChild(node.children ?? [], parentId, childNode),
        };
      }

      return node;
    });
  }

  // --- Node actions ---

  function handleSelect(selection) {
    setSelected(selection)
  }

  function handleAddNode(parentId = null, nodeType, tag) {
    const newNode =
      nodeType === "section"
        ? {
          id: nanoid(),
          type: "section",
          tag,
          className: getNextClassName(nodes, "section-"),
          styles: {},
          children: [],
        }
        : {
          id: nanoid(),
          type: "element",
          tag,
          className: getNextClassName(nodes, "element-"),
          content: "",
          styles: {},
          attrs: getDefaultAttrs(tag),
        };

    setPage((prev) => {
      const currentChildren = prev.data.children ?? [];

      return {
        ...prev,
        data: {
          ...prev.data,
          children: parentId
            ? addChild(currentChildren, parentId, newNode)
            : [...currentChildren, newNode],
        },
      };
    });

    setSelected({ type: nodeType, id: newNode.id });
  }

  function handleDeleteNode(nodeId) {
    const confirmed = window.confirm(
      selected?.type === "section"
        ? "Delete this section and all its content?"
        : "Delete this element?"
    );
    if (!confirmed) return;

    function remove(nodes = []) {
      return nodes
        .filter((node) => node.id !== nodeId)
        .map((node) => {
          if (node.type !== "section") return node;

          return {
            ...node,
            children: remove(node.children ?? []),
          };
        });
    }

    setPage((prev) => ({
      ...prev,
      data: {
        ...prev.data,
        children: remove(prev.data.children ?? []),
      },
    }));

    setSelected(null);
  }

  function handleUpdateNode(nodeId, patch) {
    function update(nodes = []) {
      return nodes.map((node) => {
        if (node.id === nodeId) {
          return {
            ...node,
            ...patch,
          };
        }

        if (node.type === "section") {
          return {
            ...node,
            children: update(node.children ?? []),
          };
        }

        return node;
      });
    }

    setPage((prev) => ({
      ...prev,
      data: {
        ...prev.data,
        children: update(prev.data.children ?? []),
      },
    }));
  }

  function handleReorderNode(activeId, overId) {
    if (!activeId || !overId || activeId === overId) return;

    function reorder(nodes = []) {
      const activeIndex = nodes.findIndex(node => node.id === activeId);
      const overIndex = nodes.findIndex(node => node.id === overId);

      if (activeIndex !== -1 && overIndex !== -1) {
        const updated = [...nodes];
        const [movedNode] = updated.splice(activeIndex, 1);
        updated.splice(overIndex, 0, movedNode);

        return updated;
      }

      return nodes.map(node => {
        if (node.type !== "section") return node;

        return {
          ...node,
          children: reorder(node.children ?? []),
        };
      });
    }

    setPage(prev => ({
      ...prev,
      data: {
        ...prev.data,
        children: reorder(prev.data.children ?? []),
      },
    }));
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
    }}
    >
      {children}
    </EditorContext.Provider>
  )
}
