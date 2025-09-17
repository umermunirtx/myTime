import { Colors } from "@/constants/Colors";
import React, { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { Appearance } from "react-native";

// 👇 Define the shape of our theme context
interface ThemeContextType {
  theme: "light" | "dark"; // Current theme
  colors: typeof Colors["light" | "dark"]; // Colors for the current theme
  setThemeManually: (newTheme: "light" | "dark") => void; // Function to switch theme manually
}

// 👇 Create the actual ThemeContext
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode; // Anything wrapped inside ThemeProvider
}

// 👇 Context provider that manages theme state
const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  // const [theme, setTheme] = useState<"light" | "dark">(
  //   (Appearance.getColorScheme() as "light" | "dark") || "light"
  // );
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // 👇 Listen to system appearance changes (auto theme switching)
  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      if (colorScheme === "light" || colorScheme === "dark") {
        setTheme(colorScheme);
      }
    });

    // Cleanup the listener on unmount
    return () => subscription.remove();
  }, []);

  // 👇 Allow manually setting the theme (overrides system preference)
  const setThemeManually = (newTheme: "light" | "dark") => {
    setTheme(newTheme);
  };

  return (
    // Provide current theme + colors + manual switch function to children
    <ThemeContext.Provider value={{ theme, colors: Colors[theme], setThemeManually }}>
      {children}
    </ThemeContext.Provider>
  );
};

// 👇 Hook to easily access theme context inside components
const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

export { ThemeProvider, useTheme };

