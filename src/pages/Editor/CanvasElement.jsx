const ALLOWED_TAGS = ["h1", "h2", "h3", "p", "div", "span", "button", "input", "a", "img"];

export default function CanvasElement({ element }) {
    const type = (element.type || "").toLowerCase().trim();
    const Tag = ALLOWED_TAGS.includes(type) ? type : "div";
    
    if (Tag === "img") {
        return (
        <img
            className="canvas-element"
            style={element.styles}
            src={element.attrs?.src || ""}
            alt={element.attrs?.alt || ""}
            draggable={false}
        />
        );
    }

    if (Tag === "input") {
    return (
        <input
            className="canvas-element"
            style={element.styles}
            type="text"
            placeholder={element.attrs?.placeholder || ""}
            disabled
        />
    );
    }

    if (Tag === "a") {
    return (
        <a
        className="canvas-element"
        style={element.styles}
        href={element.attrs?.href || "#"}
        onClick={(e) => e.preventDefault()}
        >
        {element.content}
        </a>
    );
    }

    return (
        <Tag
            className="canvas-element"
            style={element.styles}
        >
            {element.content}
        </Tag>
    );
}