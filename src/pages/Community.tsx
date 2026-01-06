import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { StartDiscussion } from "@/components/community/StartDiscussion";
import { CommunityGuidelines } from "@/components/community/CommunityGuidelines";
import { RecentDiscussions } from "@/components/community/RecentDiscussions";
import { Link } from "react-router-dom";

const Community = () => {
    return (
        <div className="min-h-screen bg-gradient-to-b from-black to-zinc-900 text-foreground">
            <Header />

            <main className="container mx-auto px-4 py-8 max-w-7xl">
                {/* Back Navigation */}
                <div className="mb-8">
                    <Link
                        to="/"
                        className="text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-2 text-sm"
                    >
                        ← Back
                    </Link>
                </div>

                {/* Page Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold mb-4 tracking-tight">Community Discussions</h1>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                        Share issues, discover fixes, and discuss new features with the community.
                    </p>
                </div>

                {/* Main Content Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column (Primary Interaction Area) */}
                    <div className="lg:col-span-2 space-y-8">
                        <StartDiscussion />
                        <RecentDiscussions />
                    </div>

                    {/* Right Column (Rules & Guidance) */}
                    <div className="lg:col-span-1">
                        <CommunityGuidelines />
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Community;
