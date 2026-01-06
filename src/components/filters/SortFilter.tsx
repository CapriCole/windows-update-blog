import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { UpdateSeverity } from "@/config/categories";
import { X } from "lucide-react";

export type SortOption = "date-desc" | "date-asc" | "severity" | "title";

interface SortFilterProps {
    sortBy: SortOption;
    onSortChange: (sort: SortOption) => void;
    selectedSeverities: UpdateSeverity[];
    onSeverityToggle: (severity: UpdateSeverity) => void;
    onClearFilters: () => void;
    showCategoryFilter?: boolean;
}

const severityOptions: { value: UpdateSeverity; label: string; color: string }[] = [
    { value: "critical", label: "Critical", color: "text-red-500" },
    { value: "important", label: "Important", color: "text-amber-500" },
    { value: "feature", label: "Feature", color: "text-blue-500" },
    { value: "informational", label: "Info", color: "text-emerald-500" },
];

export const SortFilter = ({
    sortBy,
    onSortChange,
    selectedSeverities,
    onSeverityToggle,
    onClearFilters,
}: SortFilterProps) => {
    const hasActiveFilters = selectedSeverities.length > 0 || sortBy !== "date-desc";

    return (
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between p-4 bg-card/50 rounded-lg border border-border/50">
            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
                <Label htmlFor="sort" className="text-sm font-medium whitespace-nowrap">
                    Sort by:
                </Label>
                <Select value={sortBy} onValueChange={(value) => onSortChange(value as SortOption)}>
                    <SelectTrigger id="sort" className="w-[180px] h-9">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="date-desc">Date (Newest)</SelectItem>
                        <SelectItem value="date-asc">Date (Oldest)</SelectItem>
                        <SelectItem value="severity">Severity</SelectItem>
                        <SelectItem value="title">Title (A-Z)</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* Severity Filters */}
            <div className="flex flex-wrap items-center gap-4">
                <Label className="text-sm font-medium whitespace-nowrap">Filter:</Label>
                {severityOptions.map((option) => (
                    <div key={option.value} className="flex items-center gap-2">
                        <Checkbox
                            id={`severity-${option.value}`}
                            checked={selectedSeverities.includes(option.value)}
                            onCheckedChange={() => onSeverityToggle(option.value)}
                        />
                        <Label
                            htmlFor={`severity-${option.value}`}
                            className={`text-sm cursor-pointer ${option.color}`}
                        >
                            {option.label}
                        </Label>
                    </div>
                ))}

                {/* Clear Filters */}
                {hasActiveFilters && (
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={onClearFilters}
                        className="h-8 px-2 text-xs"
                    >
                        <X className="w-3 h-3 mr-1" />
                        Clear
                    </Button>
                )}
            </div>
        </div>
    );
};
