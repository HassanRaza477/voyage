// lib/theme.ts
export const theme = {
  colors: {
    primary: {
      DEFAULT: "text-blue-600",
      bg: "bg-blue-600",
      hover: "hover:bg-blue-700",
      light: "text-blue-400",
    },
    accent: {
      DEFAULT: "text-amber-400",
      bg: "bg-amber-400",
      hover: "hover:bg-amber-500",
      light: "text-amber-300",
    },
    text: {
      primary: "text-gray-900",
      secondary: "text-gray-600",
      muted: "text-gray-500",
    },
    background: {
      light: "bg-white",
      soft: "bg-gray-50",
      gradient: "bg-gradient-to-r from-blue-600 to-blue-800",
    },
  },
  rounded: {
    xl: "rounded-xl",
    "2xl": "rounded-2xl",
  },
  shadow: {
    base: "shadow-lg",
    hover: "hover:shadow-2xl",
  },
  font: {
    heading: "font-poppins",
    body: "font-inter",
  },
};
