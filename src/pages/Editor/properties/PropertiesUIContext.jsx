import React from "react"

export const PropertiesUIContext = React.createContext()

export function PropertiesUIProvider({ children }) {
  const [openGroups, setOpenGroups] = React.useState({});

  function toggleGroup(nodeId, groupName, defaultOpen) {
    setOpenGroups((prev) => {
      const nodeGroups = prev[nodeId] || {};
      const current = nodeGroups[groupName] ?? defaultOpen

      return {
        ...prev,
        [nodeId]: {
          ...nodeGroups,
          [groupName]: !current
        },
      };
    });
  }

  function isGroupOpen(nodeId, groupName, defaultOpen) {
    const nodeGroups = openGroups[nodeId] || {};
    return nodeGroups[groupName] ?? defaultOpen
  }

  return (
    <PropertiesUIContext.Provider value={{ toggleGroup, isGroupOpen }}>
      {children}
    </PropertiesUIContext.Provider>
  );
}
