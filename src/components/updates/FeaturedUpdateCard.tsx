import { Button } from "@/components/ui/button";
import { SeverityBadge } from "@/components/ui/SeverityBadge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ArrowRight, Calendar } from "lucide-react";
import { CategoryConfig } from "@/config/categories";
import { Link } from "react-router-dom";

interface FeaturedUpdateCardProps {
    config: CategoryConfig;
}

export const FeaturedUpdateCard = ({ config }: FeaturedUpdateCardProps) => {
    const { featuredUpdate, theme, title } = config;

    return (
        <Card className={`max-w-xl w-full border-border/50 bg-card/60 backdrop-blur-md shadow-2xl relative overflow-hidden group hover:border-${theme.accent}-500/50 transition-all duration-300`}>
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${theme.gradient} opacity-10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none`} />

            <CardHeader className="space-y-4 pb-4">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-3">
                        <span className={`font-medium text-${theme.accent}-400`}>{config.title.split(' Updates')[0]}</span>
                        <SeverityBadge severity={featuredUpdate.severity} />
                    </div>
                    <div className="flex items-center gap-1.5 bg-secondary/50 px-2 py-1 rounded-full text-xs">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{featuredUpdate.date}</span>
                    </div>
                </div>

                <h2 className="text-3xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                    {featuredUpdate.title}
                </h2>
            </CardHeader>

            <CardContent className="space-y-6">
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                        {featuredUpdate.summary}
                    </p>
                    <ul className="space-y-2 text-sm">
                        {featuredUpdate.highlights.map((highlight, index) => (
                            <li key={index} className="flex items-center gap-2">
                                <div className={`w-1.5 h-1.5 rounded-full bg-${theme.accent}-500`} />
                                <span>{highlight}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <Button
                    variant="outline"
                    className={`w-full sm:w-auto gap-2 group-hover:bg-${theme.accent}-600 group-hover:text-white group-hover:border-${theme.accent}-600 transition-all duration-300`}
                    asChild
                >
                    <Link to={featuredUpdate.link}>
                        Read full update
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </Button>
            </CardContent>
        </Card>
    );
};
