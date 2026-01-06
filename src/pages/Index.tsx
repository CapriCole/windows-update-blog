import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeedTabs from "@/components/FeedTabs";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <FeedTabs />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Index;
