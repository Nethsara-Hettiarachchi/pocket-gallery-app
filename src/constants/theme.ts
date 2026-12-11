// src/constants/theme.ts


export const theme = {
  colors: {
    background: "#FFFFFF",
    surface: "#FFFFFF",

    text: "#000000",
    secondaryText: "#555555",

    primary: "#172B75",
    accent: "#E5242B",

    border: "#000000",
    cardBackground: "#FFFFFF",

    placeholder: "#888888",
    imageBackground: "#F2F2F2",
  },

  fontSizes: {
    small: 14,
    normal: 16,
    title: 18,
    heading: 24,
    largeHeading: 28,
  },

  fontWeights: {
    normal: "400",
    medium: "500",
    bold: "700",
  },

  spacing: {
    xs: 4,
    small: 8,
    medium: 16,
    large: 24,
    extraLarge: 32,
  },

  borderRadius: {
    small: 8,
    medium: 16,
    large: 24,
  },
} as const;

export const defaultSettings = {
  theme: "light",
  textSize: "default",
  highContrast: false,
  dataSaver: false,
} as const;

export function getAppTheme(highContrast: boolean) {
  if (highContrast) {
    return {
      ...theme,
      colors: {
        ...theme.colors,
        background: "#FFFFFF",
        surface: "#FFFFFF",
        text: "#000000",
        secondaryText: "#222222",
        primary: "#000000",
        accent: "#000000",
        border: "#000000",
        cardBackground: "#FFFFFF",
        placeholder: "#444444",
        imageBackground: "#EEEEEE",
      },
    };
  }

  return theme;
}