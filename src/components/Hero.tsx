const Hero = () => {
  return (
    <section className="hero-gradient py-16 md:py-24">
      <div className="container text-center">
        <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
          All Microsoft Updates.{" "}
          <span className="text-gradient">One Place.</span>
        </h1>
        <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
          The latest news, security patches, and feature updates across Windows, Cloud, AI,
          and Developer tools.
        </p>
      </div>
    </section>
  );
};

export default Hero;
