import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Check } from "lucide-react";

interface Product {
  id: string;
  name: string;
  description: string;
}

interface Category {
  id: string;
  title: string;
  products: Product[];
}

const categories: Category[] = [
  {
    id: "cloud",
    title: "Cloud",
    products: [
      { id: "azure", name: "Azure", description: "Cloud computing services" },
      { id: "power-platform", name: "Power Platform", description: "Low-code tools" },
    ],
  },
  {
    id: "developer",
    title: "Developer",
    products: [
      { id: "visual-studio", name: "Visual Studio", description: "Integrated development environment" },
      { id: "dotnet", name: ".NET", description: "Developer platform" },
    ],
  },
  {
    id: "gaming",
    title: "Gaming",
    products: [
      { id: "xbox", name: "Xbox", description: "Gaming console and services" },
    ],
  },
  {
    id: "general",
    title: "General",
    products: [
      { id: "security", name: "Security", description: "Security updates and news" },
    ],
  },
  {
    id: "hardware",
    title: "Hardware",
    products: [
      { id: "surface", name: "Surface", description: "Laptops and devices" },
    ],
  },
  {
    id: "web",
    title: "Web",
    products: [
      { id: "edge", name: "Microsoft Edge", description: "Web browser" },
      { id: "bing", name: "Bing", description: "Search engine" },
    ],
  },
  {
    id: "modern-work",
    title: "Modern Work",
    products: [
      { id: "office-365", name: "Office 365", description: "Productivity suite" },
      { id: "outlook", name: "Outlook", description: "Email and calendar" },
      { id: "teams", name: "Microsoft Teams", description: "Collaboration platform" },
      { id: "onedrive", name: "OneDrive", description: "Cloud storage" },
      { id: "m365-admin", name: "Microsoft 365 Admin", description: "Administration tools" },
    ],
  },
  {
    id: "windows",
    title: "Windows",
    products: [
      { id: "windows-11", name: "Windows 11", description: "Latest OS" },
      { id: "windows-10", name: "Windows 10", description: "Previous OS" },
      { id: "t-windows-server", name: "Windows Server", description: "Server OS" },
    ],
  },
];

const PersonalizeFeed = () => {
  const [selectedProducts, setSelectedProducts] = useState<Set<string>>(() => {
    const saved = localStorage.getItem("user-preferences");
    return saved ? new Set(JSON.parse(saved)) : new Set();
  });

  useEffect(() => {
    localStorage.setItem(
      "user-preferences",
      JSON.stringify(Array.from(selectedProducts))
    );
  }, [selectedProducts]);

  const toggleProduct = (id: string) => {
    const newSelected = new Set(selectedProducts);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedProducts(newSelected);
  };

  const selectAll = () => {
    const allIds = categories.flatMap((c) => c.products.map((p) => p.id));
    setSelectedProducts(new Set(allIds));
  };

  const clearAll = () => {
    setSelectedProducts(new Set());
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Back Navigation */}
        <div className="mb-8">
          <Link
            to="/"
            className="text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-2 text-sm"
          >
            ← Back
          </Link>
        </div>

        {/* Page Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4 tracking-tight">Personalize Your Feed</h1>
          <p className="text-muted-foreground max-w-2xl text-lg mb-6">
            Select the products, services, and categories you care about.
            Your "My Feed" will only show updates relevant to your selection.
          </p>

          <div className="flex gap-4">
            <button
              onClick={selectAll}
              className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md text-sm hover:bg-secondary/80 transition-colors"
            >
              Select All
            </button>
            <button
              onClick={clearAll}
              className="px-4 py-2 bg-transparent border border-border text-foreground rounded-md text-sm hover:bg-secondary/50 transition-colors"
            >
              Clear All
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="space-y-12">
          {categories.map((category) => (
            <div key={category.id} className="border-t border-border/50 pt-8 first:border-0 first:pt-0">
              <h2 className="text-xl font-medium mb-6 text-muted-foreground">{category.title}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {category.products.map((product) => {
                  const isSelected = selectedProducts.has(product.id);
                  return (
                    <div
                      key={product.id}
                      onClick={() => toggleProduct(product.id)}
                      className={`
                        relative p-4 rounded-lg border cursor-pointer transition-all duration-200 group
                        ${isSelected
                          ? "bg-secondary/40 border-primary/50"
                          : "bg-card border-border hover:border-border/80 hover:bg-secondary/20"}
                      `}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`
                          mt-1 h-5 w-5 rounded border flex items-center justify-center transition-colors
                          ${isSelected
                            ? "bg-primary border-primary text-primary-foreground"
                            : "border-muted-foreground/50 group-hover:border-primary/50"}
                        `}>
                          {isSelected && <Check className="h-3.5 w-3.5" />}
                        </div>
                        <div>
                          <h3 className="font-medium mb-1">{product.name}</h3>
                          <p className="text-sm text-muted-foreground">{product.description}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PersonalizeFeed;
