import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, ChevronRight } from "lucide-react";
import { SeverityBadge } from "@/components/ui/SeverityBadge";
import { UpdateSeverity } from "@/config/categories";
import { Link } from "react-router-dom";

export interface UpdateItem {
    id: string;
    title: string;
    date: string;
    category: string;
    severity: UpdateSeverity;
    link: string;
}

interface UpdateListProps {
    updates: UpdateItem[];
    emptyMessage?: string;
}

export const UpdateList = ({ updates, emptyMessage = "No updates found." }: UpdateListProps) => {
    if (updates.length === 0) {
        return (
            <div className="text-center py-12 text-muted-foreground">
                {emptyMessage}
            </div>
        );
    }

    return (
        <div className="grid gap-3">
            {updates.map((update) => (
                <Link key={update.id} to={update.link}>
                    <Card className="hover:bg-accent/5 hover:border-accent/40 transition-colors group">
                        <CardContent className="p-4 flex items-center justify-between gap-4">
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    <Badge variant="secondary" className="text-[10px] uppercase tracking-wider px-1.5 py-0 h-5">
                                        {update.category}
                                    </Badge>
                                    <SeverityBadge severity={update.severity} className="h-5 text-[10px] px-1.5 py-0" />
                                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                                        <Calendar className="w-3 h-3" />
                                        {update.date}
                                    </span>
                                </div>
                                <h3 className="font-semibold text-sm truncate group-hover:text-primary transition-colors">
                                    {update.title}
                                </h3>
                            </div>
                            <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        </CardContent>
                    </Card>
                </Link>
            ))}
        </div>
    );
};
