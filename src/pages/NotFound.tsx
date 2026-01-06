import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/search/SearchBar";
import { Link, useNavigate } from "react-router-dom";
import { Home, FileQuestion } from "lucide-react";
import { useState } from "react";

const popularPages = [
  { label: "Latest Updates", href: "/latest" },
  { label: "Windows 11 Updates", href: "/windows-11-updates" },
  { label: "Microsoft Edge Updates", href: "/edge-updates" },
  { label: "Office 365 Updates", href: "/office-365-updates" },
  { label: "Security Updates", href: "/security-updates" },
  { label: "Community", href: "/community" },
];

const NotFound = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    if (term.trim()) {
      // Navigate to latest feed with search
      navigate(`/latest?search=${encodeURIComponent(term)}`);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-16 flex items-center justify-center">
        <div className="max-w-2xl w-full text-center">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="rounded-full bg-muted/50 p-8">
              <FileQuestion className="w-24 h-24 text-muted-foreground" />
            </div>
          </div>

          {/* Title */}
          <h1 className="text-6xl font-bold mb-4">404</h1>
          <h2 className="text-3xl font-semibold mb-4">Page Not Found</h2>
          <p className="text-muted-foreground text-lg mb-8">
            Sorry, we couldn't find the page you're looking for. It might have been moved or doesn't exist.
          </p>

          {/* Search */}
          <div className="mb-8">
            <p className="text-sm text-muted-foreground mb-3">Try searching for what you need:</p>
            <SearchBar
              onSearch={handleSearch}
              placeholder="Search for updates..."
              className="max-w-md mx-auto"
            />
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button asChild size="lg">
              <Link to="/">
                <Home className="w-4 h-4 mr-2" />
                Go Home
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/latest">Browse Latest Updates</Link>
            </Button>
          </div>

          {/* Popular Pages */}
          <div className="text-left">
            <h3 className="text-lg font-semibold mb-4">Popular Pages</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {popularPages.map((page) => (
                <Link
                  key={page.href}
                  to={page.href}
                  className="p-3 rounded-lg border border-border hover:bg-accent hover:border-accent-foreground/20 transition-colors text-sm"
                >
                  {page.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;
