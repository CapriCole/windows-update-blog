import { ArrowRight } from "lucide-react";

type CategoryType = "azure" | "xbox" | "windows" | "office" | "edge" | "security";

interface ArticleCardProps {
  category: CategoryType;
  categoryLabel: string;
  date?: string;
  title: string;
  description: string;
}

const categoryClasses: Record<CategoryType, string> = {
  azure: "category-azure",
  xbox: "category-xbox",
  windows: "category-windows",
  office: "category-office",
  edge: "category-edge",
  security: "category-security",
};

const ArticleCard = ({ category, categoryLabel, date, title, description }: ArticleCardProps) => {
  return (
    <article className="bg-card border border-border rounded-lg p-5 hover:border-primary/30 transition-all duration-300 animate-fade-in group">
      <div className="flex items-center gap-2 mb-3">
        <span className={`category-badge ${categoryClasses[category]}`}>
          {categoryLabel}
        </span>
        {date && (
          <span className="text-xs text-muted-foreground">{date}</span>
        )}
      </div>
      
      <h3 className="font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
        {title}
      </h3>
      
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
        {description}
      </p>
      
      <a
        href="#"
        className="inline-flex items-center gap-1 text-sm text-primary hover:gap-2 transition-all"
      >
        Read full update
        <ArrowRight className="h-3 w-3" />
      </a>
    </article>
  );
};

export default ArticleCard;
