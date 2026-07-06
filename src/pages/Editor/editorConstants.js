// Autosave labels
export const CHIP_LABEL = {
  idle: "No changes to save",
  pending: "Unsaved changes",
  saving: "Saving…",
  saved: "Saved ✓",
  error: "Failed to save",
}

// Layout / editor UI
export const PANEL = {
  MIN_WIDTH: 160, // 10rem
  MAX_WIDTH: 400, // 25rem
  DEFAULT_WIDTH: 256 // 16rem
}

export const FLOATING_MODAL = {
  MIN_WIDTH: 320, // 20rem
  MIN_HEIGHT: 360, // 22.5rem
  DEFAULT_WIDTH: 416, // 26rem
  DEFAULT_HEIGHT: 512, // 32rem
  DEFAULT_X: 800,
  DEFAULT_Y: 200,
}

export const RESIZE_DIRECTIONS = [
  "top",
  "right",
  "bottom",
  "left",
  "top-left",
  "top-right",
  "bottom-left",
  "bottom-right",
]

// CSS helpers
export const SIDES = ["Top", "Right", "Bottom", "Left"]

// HTML
// creatable container-like tags → become type: "section"
export const CREATABLE_SECTION_TAGS = [
  "div",
  "section",
  "nav",
  "header",
  "footer",
  "main",
  "article",
  "form",
];

// creatable leaf elements → type: "element"
export const CREATABLE_ELEMENT_TAGS = [
  "h1", "h2", "h3", "h4", "h5", "h6",
  "p",
  "span",
  "a",
  "img",
  "button",
  "input",
  "textarea",
  "label"
];

// supported container-like tags → become type: "section"
export const SUPPORTED_SECTION_TAGS = [
  "div",
  "section",
  "nav",
  "header",
  "footer",
  "main",
  "article",
  "form",
  "ul",
  "ol",
  "li",
  "select"
];

// supported leaf elements → type: "element"
export const SUPPORTED_ELEMENT_TAGS = [
  "h1", "h2", "h3", "h4", "h5", "h6",
  "p",
  "span",
  "a",
  "img",
  "button",
  "input",
  "textarea",
  "label",
  "option",
  "br"
];

// special structure rules
export const RESTRICTED_RULES = {
  ul: ["li"],
  ol: ["li"],
  select: ["option"]
};

// reverse restriction
export const PARENT_ONLY = {
  li: ["ul", "ol"],
  option: ["select"]
};

// tags to ignore structurally (flatten to text)
export const INLINE_IGNORE_TAGS = [
  "strong",
  "em",
  "b",
  "i"
];

export const SELF_CLOSING_TAGS = [
  "img",
  "input",
  "br",
  "hr"
];

export const TW_PREFIXES = [
  "flex",
  "grid",
  "gap-",

  "p-", "px-", "py-", "pt-", "pr-", "pb-", "pl-",
  "m-", "mx-", "my-", "mt-", "mr-", "mb-", "ml-",

  "text-",
  "bg-",
  "border",
  "rounded",

  "w-", "h-",
  "min-w-", "max-w-",
  "min-h-", "max-h-",

  "items-",
  "justify-",
  "content-",
  "self-",
  "place-",

  "font-",
  "leading-",
  "tracking-",

  "overflow-",
  "object-",
  "z-",
  "opacity-",

  "shadow",
  "ring",
  "cursor-",
  "select-",
];
