import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck } from "lucide-react";

export const CommunityGuidelines = () => {
    return (
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm sticky top-20">
            <CardHeader className="pb-3">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                    <ShieldCheck className="h-5 w-5" />
                    <span className="text-sm font-medium uppercase tracking-wider">Guidelines</span>
                </div>
                <CardTitle className="text-lg">Community Guidelines</CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="space-y-3 text-sm text-muted-foreground">
                    <li className="flex gap-2">
                        <span className="text-primary">•</span>
                        <span>Be respectful and helpful to other members.</span>
                    </li>
                    <li className="flex gap-2">
                        <span className="text-primary">•</span>
                        <span>Search before posting to avoid duplicate topics.</span>
                    </li>
                    <li className="flex gap-2">
                        <span className="text-primary">•</span>
                        <span>No spamming, advertising, or self-promotion.</span>
                    </li>
                    <li className="flex gap-2">
                        <span className="text-primary">•</span>
                        <span>Keep discussions relevant to Microsoft products.</span>
                    </li>
                </ul>
            </CardContent>
        </Card>
    );
};
