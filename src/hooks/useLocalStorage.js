import React from "react";

export default function useLocalStorage(key, initialValue) {
  const [value, setValueState] = React.useState(() => {
    const storedValue = localStorage.getItem(key);
    return storedValue !== null ? storedValue : initialValue;
  });

  function setValue(newValue) {
    setValueState(newValue);
    localStorage.setItem(key, newValue);
  }

  function removeValue() {
    setValueState(initialValue);
    localStorage.removeItem(key);
  }

  return [value, setValue, removeValue];
}
