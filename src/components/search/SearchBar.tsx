import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface SearchBarProps {
    onSearch: (term: string) => void;
    className?: string;
    placeholder?: string;
}

export const SearchBar = ({ onSearch, className, placeholder = "Search updates..." }: SearchBarProps) => {
    const [searchTerm, setSearchTerm] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchTerm(value);
        onSearch(value);
    };

    return (
        <div className={cn("relative w-full max-w-sm", className)}>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
                type="search"
                placeholder={placeholder}
                value={searchTerm}
                onChange={handleChange}
                className="pl-9 h-9 bg-secondary/50 border-transparent focus:border-primary/50 transition-all font-medium placeholder:text-muted-foreground/70"
            />
        </div>
    );
};
