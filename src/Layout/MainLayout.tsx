import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { OrdersPage } from "../pages/Orders";
import iconPng from "../assets/icon.png";

export function MainLayout() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <>
      <header className="flex items-center justify-between p-4 container mx-auto">
        <img src={iconPng} alt="Logo" className="h-5 w-auto" />
        <button onClick={toggleTheme}>{isDark ? <Sun /> : <Moon />}</button>
      </header>

      <main>
        <OrdersPage />
      </main>
    </>
  );
}
