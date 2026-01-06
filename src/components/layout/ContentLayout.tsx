import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ContentLayoutProps {
    title: string;
    subtitle?: string; // e.g. "Author: Windows Team" or just a subline
    date?: string;
    category?: string;
    tags?: string[];
    children: React.ReactNode;
}

export const ContentLayout = ({
    title,
    subtitle,
    date,
    category,
    tags,
    children
}: ContentLayoutProps) => {
    return (
        <div className="min-h-screen bg-zinc-950 text-foreground selection:bg-blue-500/30">
            <Header />

            <main className="container mx-auto px-4 py-8 max-w-4xl relative">
                {/* Back Navigation */}
                <div className="mb-8">
                    <Link
                        to={-1 as any} // Go back to previous page
                        className="text-muted-foreground/60 hover:text-foreground transition-colors inline-flex items-center gap-2 text-sm font-medium"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back
                    </Link>
                </div>

                {/* Header Section */}
                <div className="mb-12 text-center space-y-4">
                    <div className="flex items-center justify-center gap-3 text-sm text-muted-foreground mb-4">
                        {category && <span className="font-medium text-blue-400 uppercase tracking-wider">{category}</span>}
                        {date && (
                            <>
                                <span className="text-zinc-700">•</span>
                                <span>{date}</span>
                            </>
                        )}
                        {subtitle && !category && ( // If using subtitle for author/team
                            <>
                                <span className="text-zinc-700">•</span>
                                <span>{subtitle}</span>
                            </>
                        )}
                    </div>

                    <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground leading-tight">
                        {title}
                    </h1>

                    {subtitle && category && ( // If subtitle acts as "Author" when category is present
                        <div className="text-muted-foreground text-lg">
                            {subtitle}
                        </div>
                    )}
                </div>

                {/* Content Body */}
                <article className="prose prose-invert prose-lg mx-auto max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-blue-400 hover:prose-a:text-blue-300 prose-blockquote:border-l-blue-500 prose-blockquote:bg-zinc-900/50 prose-blockquote:py-1 prose-blockquote:px-4 prose-img:rounded-xl">
                    {children}
                </article>

                {/* Tags */}
                {tags && tags.length > 0 && (
                    <div className="mt-16 pt-8 border-t border-border/30 flex flex-wrap gap-2">
                        {tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="px-3 py-1 text-sm bg-zinc-900 hover:bg-zinc-800 text-zinc-300">
                                {tag}
                            </Badge>
                        ))}
                    </div>
                )}

            </main>

            <Footer />
        </div>
    );
};
