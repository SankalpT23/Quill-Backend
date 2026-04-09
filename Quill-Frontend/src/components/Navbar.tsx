import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, PenLine, X, Home, Bookmark, User, Bell, LogOut } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";

const Navbar = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { isAuthenticated, logout, user } = useAuth();

  // Track scroll for shadow effect
  if (typeof window !== "undefined") {
    window.addEventListener("scroll", () => {
      setScrolled(window.scrollY > 10);
    }, { passive: true });
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      toast.info(`Searching for "${searchQuery}"...`);
      setSearchQuery("");
      setSearchOpen(false);
    }
  };

  return (
    <>
      {/* Desktop Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 glass-nav border-b hidden md:block transition-all duration-300 ${
        scrolled ? "border-border/60 shadow-sm" : "border-border/30"
      }`}>
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            to="/"
            className="font-serif text-2xl font-semibold text-foreground tracking-tight hover:text-primary transition-colors duration-300 active:scale-95"
          >
            Quill
          </Link>

          <div className="flex items-center gap-2">
            {searchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center gap-2 animate-fade-up">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search stories..."
                  className="bg-muted/60 rounded-xl px-4 py-2 text-sm font-sans outline-none focus:ring-2 focus:ring-primary/30 w-64 transition-all focus:w-80 focus:bg-muted/80"
                  autoFocus
                  onBlur={() => !searchQuery && setSearchOpen(false)}
                />
                <button
                  type="button"
                  onClick={() => { setSearchOpen(false); setSearchQuery(""); }}
                  className="p-2 rounded-xl hover:bg-muted active:scale-90 transition-all"
                >
                  <X size={18} className="text-muted-foreground" />
                </button>
              </form>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 rounded-xl hover:bg-muted active:scale-90 transition-all group"
                aria-label="Search"
              >
                <Search size={18} className="text-muted-foreground group-hover:text-foreground transition-colors" />
              </button>
            )}

            <button
              onClick={() => toast.info("No new notifications")}
              className="p-2 rounded-xl hover:bg-muted active:scale-90 transition-all group relative"
              aria-label="Notifications"
            >
              <Bell size={18} className="text-muted-foreground group-hover:text-foreground transition-colors" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary animate-pulse" />
            </button>

            <Link
              to="/write"
              className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2 rounded-xl text-sm font-medium hover:scale-[1.03] hover:shadow-md active:scale-[0.97] transition-all duration-200"
            >
              <PenLine size={16} />
              Write
            </Link>

            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-muted-foreground mr-1">
                 {user?.sub || 'User'}
                </span>
                <button
                  onClick={logout}
                  className="p-1 rounded-xl text-muted-foreground hover:bg-muted hover:text-red-500 transition-all group"
                  title="Logout"
                >
                  <div className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300">
                    <LogOut size={16} className="transition-colors" />
                  </div>
                </button>
              </div>
            ) : (
              <Link
                to="/auth"
                className="p-1 rounded-xl hover:bg-muted transition-all group"
                aria-label="Profile"
              >
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center ring-2 ring-transparent group-hover:ring-primary/30 transition-all duration-300">
                  <User size={16} className="text-muted-foreground group-hover:text-foreground transition-colors" />
                </div>
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Tab Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 glass-nav border-t border-border/50 md:hidden">
        <div className="flex items-center justify-around h-16 px-4">
          {[
            { to: "/", icon: Home, label: "Home" },
          ].map(({ to, icon: Icon, label }) => (
            <Link
              key={label}
              to={to}
              className={`flex flex-col items-center gap-1 text-xs transition-all duration-200 active:scale-90 ${
                location.pathname === to ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <Icon size={20} className={location.pathname === to ? "animate-bounce-once" : ""} />
              <span>{label}</span>
            </Link>
          ))}

          <button
            onClick={() => setSearchOpen(true)}
            className="flex flex-col items-center gap-1 text-xs text-muted-foreground active:scale-90 transition-all"
          >
            <Search size={20} />
            <span>Search</span>
          </button>

          <Link
            to="/write"
            className="flex items-center justify-center w-12 h-12 -mt-6 rounded-full bg-primary text-primary-foreground shadow-lg hover:scale-110 active:scale-95 transition-all duration-200 hover:shadow-xl"
          >
            <PenLine size={22} />
          </Link>

          <Link
            to="/bookmarks"
            className="flex flex-col items-center gap-1 text-xs text-muted-foreground active:scale-90 transition-all"
          >
            <Bookmark size={20} />
            <span>Saved</span>
          </Link>

          {isAuthenticated ? (
            <button
               onClick={logout}
               className="flex flex-col items-center gap-1 text-xs text-muted-foreground active:scale-90 transition-all"
            >
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          ) : (
            <Link
              to="/auth"
              className={`flex flex-col items-center gap-1 text-xs active:scale-90 transition-all ${
                location.pathname === "/auth" ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <User size={20} />
              <span>Sign In</span>
            </Link>
          )}
        </div>
      </nav>

      {/* Mobile Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[60] glass-nav md:hidden page-transition">
          <div className="p-4 pt-6">
            <form onSubmit={handleSearch} className="flex items-center gap-3">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search stories..."
                className="flex-1 bg-muted rounded-xl px-4 py-3 text-sm font-sans outline-none focus:ring-2 focus:ring-primary/30"
                autoFocus
              />
              <button
                type="button"
                onClick={() => { setSearchOpen(false); setSearchQuery(""); }}
                className="text-sm text-primary font-medium active:scale-95 transition-transform"
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Spacer for desktop nav */}
      <div className="hidden md:block h-16" />
    </>
  );
};

export default Navbar;
