import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { UpdatesHero } from "@/components/updates/UpdatesHero";
import { FeaturedUpdateCard } from "@/components/updates/FeaturedUpdateCard";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Windows11Updates = () => {
    return (
        <div className="min-h-screen bg-zinc-950 text-foreground selection:bg-blue-500/30">
            <Header />

            <main className="container mx-auto px-4 pb-20 relative">
                {/* Back Navigation */}
                <div className="absolute top-8 left-4 z-20">
                    <Link
                        to="/"
                        className="text-muted-foreground/60 hover:text-foreground transition-colors inline-flex items-center gap-2 text-sm font-medium"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back
                    </Link>
                </div>

                <UpdatesHero />

                <div className="flex justify-center -mt-8 relative z-20 px-4">
                    <FeaturedUpdateCard />
                </div>

                {/* Additional filler content could go here, but specs kept it minimal */}
            </main>

            <Footer />
        </div>
    );
};

export default Windows11Updates;
