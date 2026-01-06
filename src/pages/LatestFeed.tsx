import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SearchBar } from "@/components/search/SearchBar";
import { UpdateList } from "@/components/updates/UpdateList";
import { SortFilter, SortOption } from "@/components/filters/SortFilter";
import { EmptyState } from "@/components/ui/EmptyState";
import { Badge } from "@/components/ui/badge";
import { useState, useMemo } from "react";
import { MOCK_UPDATES, formatDate } from "@/data/mockUpdates";
import { UpdateSeverity } from "@/config/categories";
import { Search, Newspaper } from "lucide-react";

type CategoryFilter = "all" | "windows11" | "edge" | "office365" | "security" | "outlook";

const categoryOptions = [
    { value: "all" as CategoryFilter, label: "All Categories" },
    { value: "windows11" as CategoryFilter, label: "Windows 11" },
    { value: "edge" as CategoryFilter, label: "Edge" },
    { value: "office365" as CategoryFilter, label: "Office 365" },
    { value: "outlook" as CategoryFilter, label: "Outlook" },
    { value: "security" as CategoryFilter, label: "Security" },
];

const LatestFeed = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [sortBy, setSortBy] = useState<SortOption>("date-desc");
    const [selectedSeverities, setSelectedSeverities] = useState<UpdateSeverity[]>([]);
    const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");

    // Filter and sort updates
    const filteredAndSortedUpdates = useMemo(() => {
        let updates = [...MOCK_UPDATES];

        // Apply category filter
        if (categoryFilter !== "all") {
            updates = updates.filter(update => update.category === categoryFilter);
        }

        // Apply search filter
        if (searchTerm) {
            updates = updates.filter(update =>
                update.title.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Apply severity filter
        if (selectedSeverities.length > 0) {
            updates = updates.filter(update =>
                selectedSeverities.includes(update.severity)
            );
        }

        // Apply sorting
        updates = updates.sort((a, b) => {
            const dateA = new Date(a.date).getTime();
            const dateB = new Date(b.date).getTime();

            switch (sortBy) {
                case "date-desc":
                    return dateB - dateA;
                case "date-asc":
                    return dateA - dateB;
                case "severity":
                    const severityOrder = { critical: 0, important: 1, feature: 2, informational: 3 };
                    const severityDiff = severityOrder[a.severity] - severityOrder[b.severity];
                    // If same severity, sort by date (newest first)
                    return severityDiff !== 0 ? severityDiff : dateB - dateA;
                case "title":
                    const titleCompare = a.title.localeCompare(b.title, undefined, { sensitivity: 'base' });
                    // If same title, sort by date (newest first)
                    return titleCompare !== 0 ? titleCompare : dateB - dateA;
                default:
                    return 0;
            }
        });

        // Format dates for display
        return updates.map(update => ({
            ...update,
            date: formatDate(update.date)
        }));
    }, [searchTerm, selectedSeverities, sortBy, categoryFilter]);

    const handleSeverityToggle = (severity: UpdateSeverity) => {
        setSelectedSeverities(prev =>
            prev.includes(severity)
                ? prev.filter(s => s !== severity)
                : [...prev, severity]
        );
    };

    const handleClearFilters = () => {
        setSortBy("date-desc");
        setSelectedSeverities([]);
        setSearchTerm("");
        setCategoryFilter("all");
    };

    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="container mx-auto px-4 py-12">
                {/* Page Header */}
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <Newspaper className="w-8 h-8 text-primary" />
                        <h1 className="text-4xl font-bold">Latest Updates</h1>
                    </div>
                    <p className="text-muted-foreground text-lg">
                        Stay up to date with the newest updates across all Microsoft products
                    </p>
                </div>

                {/* Category Filter Chips */}
                <div className="flex flex-wrap gap-2 mb-6">
                    {categoryOptions.map((option) => (
                        <Badge
                            key={option.value}
                            variant={categoryFilter === option.value ? "default" : "outline"}
                            className="cursor-pointer px-4 py-2 text-sm"
                            onClick={() => setCategoryFilter(option.value)}
                        >
                            {option.label}
                        </Badge>
                    ))}
                </div>

                {/* Search Bar */}
                <div className="mb-6">
                    <SearchBar
                        onSearch={setSearchTerm}
                        placeholder="Search all updates..."
                        className="max-w-md"
                    />
                </div>

                {/* Sort & Filter */}
                <div className="mb-8">
                    <SortFilter
                        sortBy={sortBy}
                        onSortChange={setSortBy}
                        selectedSeverities={selectedSeverities}
                        onSeverityToggle={handleSeverityToggle}
                        onClearFilters={handleClearFilters}
                    />
                </div>

                {/* Results */}
                <div className="max-w-3xl mx-auto">
                    <div className="mb-4 text-sm text-muted-foreground">
                        Showing {filteredAndSortedUpdates.length} update{filteredAndSortedUpdates.length !== 1 ? 's' : ''}
                    </div>

                    {filteredAndSortedUpdates.length > 0 ? (
                        <UpdateList updates={filteredAndSortedUpdates} />
                    ) : (
                        <EmptyState
                            icon={Search}
                            title="No updates found"
                            description="No updates match your current filters. Try adjusting your search or filters."
                            actionLabel="Clear Filters"
                            onAction={handleClearFilters}
                        />
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default LatestFeed;
