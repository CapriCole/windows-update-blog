import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

const navItems = [
    { label: "Latest", href: "/latest" },
    { label: "Personalize", href: "/personalize" },
    { label: "Community", href: "/community" },
    { label: "Windows 11", href: "/windows-11-updates" },
    { label: "Edge", href: "/edge-updates" },
    { label: "Office 365", href: "/office-365-updates" },
    { label: "Security", href: "/security-updates" },
];

export const MobileNav = () => {
    const [open, setOpen] = useState(false);
    const location = useLocation();

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                <SheetHeader>
                    <SheetTitle className="flex items-center gap-2">
                        <div className="h-5 w-5 bg-primary rounded-sm flex items-center justify-center">
                            <span className="text-primary-foreground text-xs font-bold">W</span>
                        </div>
                        WindowsUpdateBlog
                    </SheetTitle>
                </SheetHeader>

                <nav className="flex flex-col gap-4 mt-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.label}
                            to={item.href}
                            onClick={() => setOpen(false)}
                            className={`text-lg transition-colors py-2 px-4 rounded-md ${location.pathname === item.href
                                    ? "bg-accent text-accent-foreground font-medium"
                                    : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                                }`}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="absolute bottom-8 left-6 right-6 pt-6 border-t border-border">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Theme</span>
                        <ThemeToggle />
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
};
