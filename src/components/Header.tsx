import { Link, useLocation } from "react-router-dom";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { MobileNav } from "@/components/MobileNav";

const navItems = [
  { label: "Latest", href: "/latest" },
  { label: "Personalize", href: "/personalize" },
  { label: "Community", href: "/community" },
  { label: "Windows11", href: "/windows-11-updates" },
  { label: "Edge", href: "/edge-updates" },
  { label: "Office365", href: "/office-365-updates" },
  { label: "Outlook", href: "/outlook-updates" },
  { label: "Security", href: "/security-updates" },
];

const Header = () => {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between">
        <div className="flex items-center gap-4">
          <MobileNav />
          <Link to="/" className="flex items-center gap-2">
            <div className="h-5 w-5 bg-primary rounded-sm flex items-center justify-center">
              <span className="text-primary-foreground text-xs font-bold">W</span>
            </div>
            <span className="font-semibold text-foreground">WindowsUpdateBlog</span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className={`text-sm transition-colors ${location.pathname === item.href
                ? "text-foreground font-medium"
                : "text-muted-foreground hover:text-foreground"
                }`}
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
};

export default Header;
