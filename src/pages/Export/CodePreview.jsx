import React from "react";
import Prism from "prismjs";
import "prismjs/components/prism-css";
import "prismjs/components/prism-markup";
import "prismjs/plugins/line-numbers/prism-line-numbers";
import "prismjs/plugins/line-numbers/prism-line-numbers.css";
import "prismjs/themes/prism-tomorrow.css";

export default function CodePreview({ mode, code }) {
  const language = mode === "css" ? "css" : "markup";

  React.useEffect(() => {
    Prism.highlightAll();
  }, [code]);

  return (
    <pre className={`code-field line-numbers language-${language}`}>
      <code className={`language-${language}`}>
        {code}
      </code>
    </pre>
  )
}
