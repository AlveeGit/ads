import React from "react";
import { Outlet } from "react-router-dom";
import { useTheme } from "@contexts/ThemeContext";
import { useI18n } from "@contexts/I18nContext";
import { Button } from "@components/ui/Button";
import { Moon, Sun, Globe } from "lucide-react";

const AuthLayout: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage } = useI18n();

  return (
    <div className="min-h-screen bg-background">
      <header className="absolute top-0 right-0 p-4 z-10">
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLanguage(language === "en" ? "ar" : "en")}
            className="relative"
          >
            <Globe className="h-4 w-4" />
            <span className="absolute -top-1 -right-1 text-xs bg-primary text-primary-foreground rounded-full w-4 h-4 flex items-center justify-center">
              {language === "en" ? "A" : "E"}
            </span>
          </Button>

          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </Button>
        </div>
      </header>

      <main className="min-h-screen flex items-center justify-center">
        <Outlet />
      </main>

      <footer className="absolute bottom-0 left-0 right-0 p-4 text-center text-sm text-muted-foreground">
        <p>&copy; 2024 Ads Platform. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default AuthLayout;
