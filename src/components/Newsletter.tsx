import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast({
        title: "Subscribed!",
        description: "You'll receive the latest updates in your inbox.",
      });
      setEmail("");
    }
  };

  return (
    <section className="py-12 border-t border-border">
      <div className="container max-w-xl text-center">
        <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-2">
          Never Miss an Update
        </h2>
        <p className="text-muted-foreground text-sm mb-6">
          Get the latest Windows, Edge, and Office news delivered straight to your inbox.
        </p>
        
        <form onSubmit={handleSubmit} className="flex gap-2 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-secondary border-border focus:border-primary"
          />
          <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
