// Typography

export const FONT_FAMILY = {
  "font-sans": "ui-sans-serif, system-ui, sans-serif",
  "font-serif": "ui-serif, Georgia, serif",
  "font-mono": "ui-monospace, SFMono-Regular, monospace",
};

export const FONT_SIZE = {
  "text-sm": "0.875rem",   // 14px
  "text-base": "1rem",     // 16px
  "text-lg": "1.125rem",   // 18px
  "text-xl": "1.25rem",    // 20px
};

export const FONT_WEIGHT = {
  "font-normal": "400",
  "font-medium": "500",
  "font-semibold": "600",
  "font-bold": "700",
};

export const TEXT_ALIGN = {
  "text-left": "left",
  "text-center": "center",
  "text-right": "right",
};

// Spacing

export const SPACING = {
  "0": "0",
  "1": "0.25rem",
  "2": "0.5rem",
  "3": "0.75rem",
  "4": "1rem",
  "6": "1.5rem",
  "8": "2rem",
}

// Layout

export const GAP = {
  "gap-2": "0.5rem",
  "gap-4": "1rem",
  "gap-6": "1.5rem",
  "gap-8": "2rem",
}

export const FLEX_DIRECTION = {
  "flex-row": "row",
  "flex-col": "column",
}

export const JUSTIFY_CONTENT = {
  "justify-start": "flex-start",
  "justify-end": "flex-end",
  "justify-center": "center",
  "justify-between": "space-between",
  "justify-around": "space-around",
  "justify-evenly": "space-evenly",
}

export const ALIGN_ITEMS = {
  "items-start": "flex-start",
  "items-end": "flex-end",
  "items-center": "center",
  "items-baseline": "baseline",
  "items-stretch": "stretch",
}

export const GRID_COLUMNS = {
  "grid-cols-1": "repeat(1, minmax(0, 1fr))",
  "grid-cols-2": "repeat(2, minmax(0, 1fr))",
  "grid-cols-3": "repeat(3, minmax(0, 1fr))",
}

export const JUSTIFY_ITEMS = {
  "justify-items-start": "start",
  "justify-items-end": "end",
  "justify-items-center": "center",
  "justify-items-stretch": "stretch",
}

export const FLEX = {
  "flex-1": "1 1 0%",
  "flex-auto": "auto",
  "flex-initial": "0 auto",
  "flex-none": "none",
}

// Box Styling

export const BORDER_RADIUS = {
  "rounded-none": "0",
  "rounded-sm": "0.25rem",
  "rounded-md": "0.375rem",
  "rounded-lg": "0.5rem",
  "rounded-xl": "0.75rem",
  "rounded-2xl": "1rem",
  "rounded-full": "9999px"
}

export const BOX_SHADOW = {
  "shadow-none": "0 0 #0000",
  "shadow-xs": "0 1px 2px 0 rgb(0 0 0 / 0.05)",
  "shadow-sm": "0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)",
  "shadow-md": "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
  "shadow-lg": "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
  "shadow-xl": "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
  "shadow-2xl": "0 25px 50px -12px rgb(0 0 0 / 0.25)"
}

export const BORDER_STYLE = {
  "border-solid": "solid",
  "border-dashed": "dashed",
  "border-dotted": "dotted",
  "border-double": "double",
  "border-none": "none"
}

export const BORDER_WIDTH = {
  "border-0": "0",
  "border-1": "1px",
  "border-2": "2px",
  "border-3": "3px",
  "border-4": "4px",
  "border-6": "6px",
  "border-8": "8px"
}

export const OPACITY = {
  "opacity-0": "0",
  "opacity-25": "0.25",
  "opacity-50": "0.5",
  "opacity-75": "0.75",
  "opacity-100": "1",
}

// Sizing

export const ASPECT_RATIO = {
  "aspect-auto": "auto",
  "aspect-square": "1 / 1",
  "aspect-video": "16 / 9",
  "aspect-[3/4]": "3 / 4",
  "aspect-[4/3]": "4 / 3",
  "aspect-[9/16]": "9 / 16"
}

export const OBJECT_FIT = {
  "object-contain": "contain",
  "object-cover": "cover",
  "object-fill": "fill",
  "object-none": "none",
  "object-scale-down": "scale-down"
}

export const OBJECT_POSITION = {
  "object-center": "center",
  "object-top": "top",
  "object-bottom": "bottom",
  "object-left": "left",
  "object-right": "right",
  "object-left-top": "left top",
  "object-right-top": "right top",
  "object-left-bottom": "left bottom",
  "object-right-bottom": "right bottom",
}

export const WIDTH_BASIC = {
  "w-auto": "auto",
  "w-fit": "fit-content",
  "w-full": "100%",
}

export const WIDTH_FRACTIONS = {
  "w-1/2": "50%",
  "w-1/3": "33.3333%",
  "w-2/3": "66.6667%",
  "w-1/4": "25%",
  "w-3/4": "75%",
}

export const WIDTH_FIXED = {
  "w-24": "6rem",
  "w-32": "8rem",
  "w-40": "10rem",
  "w-64": "16rem",
  "w-80": "20rem",
}

export const WIDTH = {
  ...WIDTH_BASIC,
  ...WIDTH_FRACTIONS,
  ...WIDTH_FIXED,
}

export const HEIGHT = {
  "h-auto": "auto",
  "h-full": "100%",
  "h-fit": "fit-content",
  "h-24": "6rem",
  "h-32": "8rem",
  "h-40": "10rem",
  "h-64": "16rem",
  "h-80": "20rem",
}


export const FONT_FAMILY_OPTIONS = Object.keys(FONT_FAMILY)
export const FONT_SIZE_OPTIONS = Object.keys(FONT_SIZE)
export const FONT_WEIGHT_OPTIONS = Object.keys(FONT_WEIGHT)
export const TEXT_ALIGN_OPTIONS = Object.keys(TEXT_ALIGN)
export const SPACING_OPTIONS = Object.keys(SPACING)
export const GAP_OPTIONS = Object.keys(GAP)
export const FLEX_DIRECTION_OPTIONS = Object.keys(FLEX_DIRECTION)
export const JUSTIFY_CONTENT_OPTIONS = Object.keys(JUSTIFY_CONTENT)
export const ALIGN_ITEMS_OPTIONS = Object.keys(ALIGN_ITEMS)
export const GRID_COLUMNS_OPTIONS = Object.keys(GRID_COLUMNS)
export const JUSTIFY_ITEMS_OPTIONS = Object.keys(JUSTIFY_ITEMS)
export const FLEX_OPTIONS = Object.keys(FLEX)
export const BORDER_RADIUS_OPTIONS = Object.keys(BORDER_RADIUS)
export const BOX_SHADOW_OPTIONS = Object.keys(BOX_SHADOW)
export const BORDER_STYLE_OPTIONS = Object.keys(BORDER_STYLE)
export const BORDER_WIDTH_OPTIONS = Object.keys(BORDER_WIDTH)
export const OPACITY_OPTIONS = Object.keys(OPACITY)
export const ASPECT_RATIO_OPTIONS = Object.keys(ASPECT_RATIO)
export const OBJECT_FIT_OPTIONS = Object.keys(OBJECT_FIT)
export const OBJECT_POSITION_OPTIONS = Object.keys(OBJECT_POSITION)
export const WIDTH_BASIC_OPTIONS = Object.keys(WIDTH_BASIC)
export const WIDTH_FRACTIONS_OPTIONS = Object.keys(WIDTH_FRACTIONS)
export const WIDTH_FIXED_OPTIONS = Object.keys(WIDTH_FIXED)
export const WIDTH_OPTIONS = Object.keys(WIDTH)
export const HEIGHT_OPTIONS = Object.keys(HEIGHT)
