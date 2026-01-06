import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const StartDiscussion = () => {
    return (
        <Card className="mb-8 border-border/50 shadow-sm bg-card/50 backdrop-blur-sm">
            <CardHeader>
                <CardTitle className="text-xl font-semibold">Start a Discussion</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Select defaultValue="windows-11">
                        <SelectTrigger className="w-full md:w-[200px] bg-background">
                            <SelectValue placeholder="Select Category" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="windows-11">Windows 11</SelectItem>
                            <SelectItem value="windows-10">Windows 10</SelectItem>
                            <SelectItem value="edge">Microsoft Edge</SelectItem>
                            <SelectItem value="office-365">Office 365</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <div className="space-y-2">
                    <Input
                        placeholder="Title (e.g., Issue with KB5030211)"
                        className="bg-background"
                    />
                </div>

                <div className="space-y-2">
                    <Textarea
                        placeholder="Describe your issue or topic..."
                        className="min-h-[120px] bg-background"
                    />
                </div>

                <Button className="bg-blue-600 hover:bg-blue-700 text-white font-medium">
                    Post a Discussion
                </Button>
            </CardContent>
        </Card>
    );
};
