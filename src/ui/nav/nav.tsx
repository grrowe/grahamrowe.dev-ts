import "./nav.css";
import { NavLink } from "react-router-dom";

import { Moon, Sun } from "../components/footerSocials";

interface HeaderProps {
  title?: string;
  subtitle?: string;
  navLinks: { label: string; href: string }[];
  toggleTheme?: () => void;
  theme?: string;
}

const Header = ({
  title,
  subtitle,
  navLinks,
  toggleTheme,
  theme,
}: HeaderProps) => {
  return (
    <header id="nav">
      <div className="navInner">
        <div>
          {title && <h1>{title}</h1>}
          {subtitle && <p>{subtitle}</p>}
        </div>

        {navLinks && (
          <nav>
            <div id="navLinks">
              {navLinks.map((link) => (
                <span key={link.href}>
                  <NavLink className="navLink" to={link.href}>
                    {link.label}
                  </NavLink>
                </span>
              ))}
            </div>
            <div className="darkModeButton">
              <button
                className="toggleDarkMode"
                onClick={toggleTheme}
                type="button"
                aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              >
                {theme === "dark" ? (
                  <Moon dark={theme !== "dark" ? true : false} />
                ) : (
                  <Sun dark={theme !== "dark" ? true : false} />
                )}
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
