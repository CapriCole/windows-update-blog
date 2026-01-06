import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { categories, CategoryId, UpdateSeverity } from "@/config/categories";
import { FeaturedUpdateCard } from "@/components/updates/FeaturedUpdateCard";
import { UpdatesHero } from "@/components/updates/UpdatesHero";
import { SearchBar } from "@/components/search/SearchBar";
import { UpdateList } from "@/components/updates/UpdateList";
import { SortFilter, SortOption } from "@/components/filters/SortFilter";
import { EmptyState } from "@/components/ui/EmptyState";
import { useState, useMemo } from "react";
import { Navigate } from "react-router-dom";
import { MOCK_UPDATES, formatDate } from "@/data/mockUpdates";
import { Search } from "lucide-react";

interface CategoryPageProps {
    categoryId: CategoryId;
}

const CategoryPage = ({ categoryId }: CategoryPageProps) => {
    const config = categories[categoryId];
    const [searchTerm, setSearchTerm] = useState("");
    const [sortBy, setSortBy] = useState<SortOption>("date-desc");
    const [selectedSeverities, setSelectedSeverities] = useState<UpdateSeverity[]>([]);

    if (!config) {
        return <Navigate to="/404" replace />;
    }

    // Filter and sort updates
    const filteredAndSortedUpdates = useMemo(() => {
        let updates = MOCK_UPDATES.filter(update => update.category === categoryId);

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
        updates = [...updates].sort((a, b) => {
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
    }, [categoryId, searchTerm, selectedSeverities, sortBy]);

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
    };

    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="pb-16">
                <UpdatesHero config={config} />

                <div className="container mx-auto px-4 -mt-8 relative z-10 space-y-8">

                    {/* Search Section */}
                    <div className="flex justify-end">
                        <SearchBar
                            onSearch={setSearchTerm}
                            placeholder={`Search ${config.title}...`}
                            className="bg-card shadow-lg backdrop-blur-sm"
                        />
                    </div>

                    {/* Sort & Filter */}
                    <SortFilter
                        sortBy={sortBy}
                        onSortChange={setSortBy}
                        selectedSeverities={selectedSeverities}
                        onSeverityToggle={handleSeverityToggle}
                        onClearFilters={handleClearFilters}
                    />

                    {/* Content */}
                    {searchTerm || selectedSeverities.length > 0 ? (
                        <div className="animate-fade-in">
                            <h2 className="text-xl font-semibold mb-6">
                                {searchTerm ? `Search Results for "${searchTerm}"` : "Filtered Results"}
                            </h2>
                            {filteredAndSortedUpdates.length > 0 ? (
                                <UpdateList updates={filteredAndSortedUpdates} />
                            ) : (
                                <EmptyState
                                    icon={Search}
                                    title="No updates found"
                                    description={`No updates match your current filters in ${config.title}. Try adjusting your search or filters.`}
                                    actionLabel="Clear Filters"
                                    onAction={handleClearFilters}
                                />
                            )}
                        </div>
                    ) : (
                        <>
                            {/* Featured Update */}
                            <div className="flex justify-center mb-16">
                                <FeaturedUpdateCard config={config} />
                            </div>

                            {/* Recent Updates List */}
                            <div className="max-w-2xl mx-auto">
                                <h3 className="text-lg font-medium mb-4 text-muted-foreground uppercase tracking-wide text-sm">
                                    Recent Updates ({filteredAndSortedUpdates.length})
                                </h3>
                                <UpdateList updates={filteredAndSortedUpdates} />
                            </div>
                        </>
                    )}

                </div>
            </main>

            <Footer />
        </div>
    );
};

export default CategoryPage;
