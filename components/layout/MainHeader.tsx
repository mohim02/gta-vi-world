
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  ChevronDown,
  Search,
  Sun,
  Moon,
  UserRound,
} from "lucide-react";
import BrandLogo from "./BrandLogo";
import {
  globalSearch,
  type SearchFilter,
} from "@/lib/search/global-search";

const navigation = [
  { label: "Home", href: "/" },
  {
    label: "Characters",
    href: "/#characters",
    items: [
      {
        title: "Main Characters",
        description: "Meet the central characters",
        href: "/#characters",
      },
      {
        title: "Supporting Characters",
        description: "Discover other characters",
        href: "/#characters",
      },
      {
        title: "Character Profiles",
        description: "Explore character details",
        href: "/#characters",
      },
    ],
  },
  {
    label: "Map",
    href: "/#map",
    items: [
      {
        title: "Vice City",
        description: "Explore the iconic city",
        href: "/#map",
      },
      {
        title: "Leonida",
        description: "Discover the wider world",
        href: "/#map",
      },
      {
        title: "Locations",
        description: "Find interesting places",
        href: "/#map",
      },
    ],
  },
  {
    label: "Vehicles",
    href: "/#vehicles",
    items: [
      {
        title: "Cars",
        description: "Explore available cars",
        href: "/#vehicles",
      },
      {
        title: "Motorcycles",
        description: "Discover motorcycles",
        href: "/#vehicles",
      },
      {
        title: "Boats",
        description: "Explore water vehicles",
        href: "/#vehicles",
      },
    ],
  },
  {
    label: "Guides",
    href: "/#guides",
    items: [
      {
        title: "Beginner Guides",
        description: "Start your journey",
        href: "/#guides",
      },
      {
        title: "Missions",
        description: "Mission information and guides",
        href: "/#guides",
      },
      {
        title: "Tips & Tricks",
        description: "Helpful gameplay tips",
        href: "/#guides",
      },
    ],
  },
  { label: "News", href: "/#news" },
];

export default function MainHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [searchFilter, setSearchFilter] = useState<SearchFilter>("all");
  const [language, setLanguage] = useState<"EN" | "BN">("EN");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [profileOpen, setProfileOpen] = useState(false);
  const [themeLoaded, setThemeLoaded] = useState(false);

 const searchResults = globalSearch(searchQuery, searchFilter).slice(0, 8);

  const searchSuggestions =
    searchQuery.trim().length < 2
      ? []
      : searchResults.slice(0, 5);
const saveSearchHistory = (query: string) => {
  const trimmedQuery = query.trim();

  if (trimmedQuery.length < 2) return;

  setSearchHistory((current) => {
    const updatedHistory = [
      trimmedQuery,
      ...current.filter(
        (item) => item.toLowerCase() !== trimmedQuery.toLowerCase()
      ),
    ].slice(0, 8);

    localStorage.setItem(
      "gta-vi-search-history",
      JSON.stringify(updatedHistory)
    );

    return updatedHistory;
  });
};
  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };
  useEffect(() => {
    const savedHistory = localStorage.getItem("gta-vi-search-history");

    if (savedHistory) {
      try {
        setSearchHistory(JSON.parse(savedHistory));
      } catch {
        localStorage.removeItem("gta-vi-search-history");
      }
    }
  }, []);
  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setSearchOpen(true);
      }

      if (event.key === "Escape") {
        setSearchOpen(false);
      }
    };

    window.addEventListener("keydown", handleShortcut);

    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem("gta-vi-world-theme");
    const initialTheme = savedTheme === "light" ? "light" : "dark";

    setTheme(initialTheme);
    document.documentElement.setAttribute("data-theme", initialTheme);
    setThemeLoaded(true);
  }, []);

  useEffect(() => {
    if (!themeLoaded) return;

    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("gta-vi-world-theme", theme);
  }, [theme, themeLoaded]);

  return (
    <header
      className="site-header"
      onMouseLeave={() => setActiveMegaMenu(null)}
    >
      <div className="header-inner">
        <BrandLogo />

        <nav className="desktop-navigation" aria-label="Main navigation">
          {navigation.map((item) => (
            <div
              key={item.label}
              className="mega-menu-wrapper"
              onMouseEnter={() =>
                setActiveMegaMenu(item.items ? item.label : null)
              }
              onFocus={() =>
                setActiveMegaMenu(item.items ? item.label : null)
              }
            >
              <Link
                href={item.href}
                className="desktop-nav-link"
                aria-haspopup={item.items ? "true" : undefined}
                aria-expanded={
                  item.items ? activeMegaMenu === item.label : undefined
                }
              >
                {item.label}
                {item.items && <ChevronDown size={14} />}
              </Link>

              {item.items && (
                <div
                  className={`mega-menu-panel ${
                    activeMegaMenu === item.label ? "is-open" : ""
                  }`}
                >
                  <div className="mega-menu-heading">
                    <span>EXPLORE {item.label.toUpperCase()}</span>
                    <p>Discover more of GTA VI WORLD</p>
                  </div>

                  <div className="mega-menu-grid">
                    {item.items.map((subItem) => (
                      <Link
                        key={subItem.title}
                        href={subItem.href}
                        className="mega-menu-item"
                        onClick={() => setActiveMegaMenu(null)}
                      >
                        <span>{subItem.title}</span>
                        <small>{subItem.description}</small>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <button
          type="button"
          className="language-selector"
          onClick={() =>
            setLanguage(language === "EN" ? "BN" : "EN")
          }
          aria-label="Change language"
        >
          {language}
          <ChevronDown size={14} />
        </button>

        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? (
            <Sun size={18} />
          ) : (
            <Moon size={18} />
          )}
        </button>

        <div className="profile-menu-wrapper">
          <button
            type="button"
            className="profile-button"
            onClick={() => setProfileOpen(!profileOpen)}
          >
            <UserRound size={18} />
            <span>Profile</span>
            <ChevronDown size={14} />
          </button>

          {profileOpen && (
            <div className="profile-dropdown">
              <p>Welcome to GTA VI WORLD</p>
              <Link
                href="/profile"
                onClick={() => setProfileOpen(false)}
              >
                My Profile
              </Link>
              <Link
                href="/login"
                onClick={() => setProfileOpen(false)}
              >
                Sign In
              </Link>
            </div>
          )}
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="header-search-button"
            onClick={() => setSearchOpen(true)}
            aria-label="Open search"
          >
            <Search size={19} />
            <span>Search</span>
            <kbd>Ctrl K</kbd>
          </button>

          <span className="text-xs font-medium tracking-widest text-slate-400">
            EXPLORE THE WORLD
          </span>

          <button
            type="button"
            className="mobile-menu-button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? (
              <X size={23} />
            ) : (
              <Menu size={23} />
            )}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        className={`mobile-navigation ${
          mobileMenuOpen ? "is-open" : ""
        }`}
        aria-label="Mobile navigation"
      >
        {navigation.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="mobile-nav-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}

        <Link
          href="/profile"
          className="mobile-nav-link"
          onClick={() => setMobileMenuOpen(false)}
        >
          Profile
        </Link>
      </nav>

      {searchOpen && (
        <div
          className="global-search-overlay"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="global-search-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="global-search-input">
              <Search size={21} />

              <input
                autoFocus
                type="search"
                placeholder="Search GTA VI WORLD..."
                value={searchQuery}
                onChange={(event) => {
  const value = event.target.value;
  setSearchQuery(value);

  if (value.trim().length >= 2) {
    saveSearchHistory(value);
  }
}}
              />

              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery("");
                }}
                aria-label="Close search"
              >
                <X size={20} />
              </button>
            </div>
<div className="search-filter-buttons">
  {(["all", "character", "location"] as const).map((filter) => (
    <button
      key={filter}
      type="button"
      className={searchFilter === filter ? "active" : ""}
      onClick={() => setSearchFilter(filter)}
    >
      {filter === "all"
        ? "All"
        : filter === "character"
          ? "Characters"
          : "Locations"}
    </button>
  ))}
</div>
            {searchQuery.trim().length < 2 ? (
  <div>
    <p className="global-search-hint">
      {searchQuery.trim().length === 0
        ? "Search characters, locations, vehicles and guides"
        : "Keep typing for suggestions..."}
    </p>

    {searchHistory.length > 0 && (
      <div className="global-search-results">
        <p className="global-search-hint">Recent Searches</p>

        {searchHistory.map((item) => (
          <button
            key={item}
            type="button"
            className="global-search-result"
            onClick={() => setSearchQuery(item)}
          >
            <strong>{item}</strong>
          </button>
        ))}
      </div>
    )}
  </div>
            ) : (
              <div className="global-search-results">
                {searchSuggestions.length > 0 ? (
                  searchSuggestions.map((result) => (
                    <Link
                      key={`${result.type}-${result.id}`}
                      href={result.href}
                      className="global-search-result"
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery("");
                      }}
                    >
                      <div>
                        <strong>{result.title}</strong>
                        <p>{result.description}</p>
                      </div>

                      <span>{result.type}</span>
                    </Link>
                  ))
                ) : (
                  <p className="global-search-hint">
                    No suggestions found.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
