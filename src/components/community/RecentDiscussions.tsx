import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MessageSquare, ThumbsUp } from "lucide-react";

interface Discussion {
    id: string;
    author: {
        name: string;
        image?: string;
        initials: string;
    };
    timeago: string;
    category: string;
    title: string;
    preview: string;
    likes: number;
    comments: number;
    showInlineComment?: boolean;
}

const discussions: Discussion[] = [
    {
        id: "1",
        author: { name: "Alex Chen", initials: "AC" },
        timeago: "2h ago",
        category: "Windows 11",
        title: "Windows 11 KB5035942 fails to install",
        preview: "I've been trying to install the latest cumulative update for the past two days but it keeps failing with error code 0x800f0922. Has anyone else encountered this?",
        likes: 24,
        comments: 12
    },
    {
        id: "2",
        author: { name: "Sarah Miller", initials: "SM" },
        timeago: "4h ago",
        category: "Edge",
        title: "New Edge vertical tabs are amazing",
        preview: "Just switched to vertical tabs and the screen real estate savings on ultrawide monitors is fantastic. Does anyone know if we can group them automatically?",
        likes: 156,
        comments: 45
    },
    {
        id: "3",
        author: { name: "John Doe", initials: "JD" },
        timeago: "1d ago",
        category: "General",
        title: "Hello World",
        preview: "Just testing out the new community features. Looks great so far!",
        likes: 5,
        comments: 2,
        showInlineComment: true
    }
];

export const RecentDiscussions = () => {
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-semibold tracking-tight">Recent Discussions</h2>
            <div className="space-y-4">
                {discussions.map((discussion) => (
                    <Card key={discussion.id} className="border-border/50 hover:border-border transition-colors">
                        <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                            <div className="flex items-center gap-2">
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src={discussion.author.image} />
                                    <AvatarFallback>{discussion.author.initials}</AvatarFallback>
                                </Avatar>
                                <div className="flex flex-col">
                                    <span className="text-sm font-medium leading-none">{discussion.author.name}</span>
                                    <span className="text-xs text-muted-foreground">{discussion.timeago}</span>
                                </div>
                            </div>
                            <Badge variant="secondary" className="font-normal">
                                {discussion.category}
                            </Badge>
                        </CardHeader>
                        <CardContent>
                            <h3 className="text-lg font-semibold mb-2 hover:text-blue-500 cursor-pointer transition-colors">
                                {discussion.title}
                            </h3>
                            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                                {discussion.preview}
                            </p>

                            <div className="flex items-center gap-4 text-muted-foreground">
                                <Button variant="ghost" size="sm" className="gap-2 h-8 px-2">
                                    <ThumbsUp className="h-4 w-4" />
                                    <span className="text-xs">{discussion.likes}</span>
                                </Button>
                                <Button variant="ghost" size="sm" className="gap-2 h-8 px-2">
                                    <MessageSquare className="h-4 w-4" />
                                    <span className="text-xs">{discussion.comments}</span>
                                </Button>
                            </div>

                            {discussion.showInlineComment && (
                                <div className="mt-4 pt-4 border-t border-border/50 flex gap-2">
                                    <Input
                                        placeholder="Write a comment..."
                                        className="h-9 bg-secondary/50 border-transparent focus:border-input"
                                    />
                                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                                        Post
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};
