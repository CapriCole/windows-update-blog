import { Badge } from "@/components/ui/badge";
import { UpdateSeverity } from "@/config/categories";
import { cn } from "@/lib/utils";
import { AlertCircle, AlertTriangle, Info, Sparkles } from "lucide-react";

interface SeverityBadgeProps {
    severity: UpdateSeverity;
    className?: string;
}

export const SeverityBadge = ({ severity, className }: SeverityBadgeProps) => {
    const config = {
        critical: {
            label: "Critical",
            icon: AlertCircle,
            className: "bg-red-500/15 text-red-500 dark:text-red-400 hover:bg-red-500/25 border-red-500/20",
        },
        important: {
            label: "Important",
            icon: AlertTriangle,
            className: "bg-amber-500/15 text-amber-600 dark:text-amber-400 hover:bg-amber-500/25 border-amber-500/20",
        },
        feature: {
            label: "Feature",
            icon: Sparkles,
            className: "bg-blue-500/15 text-blue-600 dark:text-blue-400 hover:bg-blue-500/25 border-blue-500/20",
        },
        informational: {
            label: "Info",
            icon: Info,
            className: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/25 border-emerald-500/20",
        },
    };

    const { label, icon: Icon, className: colorClass } = config[severity];

    return (
        <Badge
            variant="outline"
            className={cn("gap-1.5 py-0.5 font-medium border transition-colors", colorClass, className)}
        >
            <Icon className="w-3.5 h-3.5" />
            <span className="uppercase text-[0.65rem] tracking-wider">{label}</span>
        </Badge>
    );
};
