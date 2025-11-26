import { Link } from "react-router-dom";
import { Dna, Activity, Book, AlertCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";

const Home = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <main className="container mx-auto px-6 pt-24 pb-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/30">
              Interactive 3D Learning
            </div>
            
            <h1 className="text-6xl font-bold leading-tight">
              <span className="text-primary">Explore</span>
              <br />
              <span className="text-secondary">Life at</span>
              <br />
              <span className="text-accent">Molecular</span>
              <br />
              <span className="text-primary">Scale</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-xl">
              Dive into an immersive 3D experience of DNA, chromosomes, and cellular processes. 
              Navigate through the building blocks of life with stunning visualizations.
            </p>
            
            <div className="flex gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Start Exploring
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10">
                View Processes
              </Button>
            </div>
          </div>

          {/* Right Content - 3D Model Placeholder */}
          <div className="relative h-[600px] flex items-center justify-center">
            {/* === EMBED 3D DNA DOUBLE HELIX MODEL HERE === */}
            {/* This is where your 3D DNA model should be embedded */}
            {/* The model should:
                - Show a rotating DNA double helix
                - Have interactive controls (rotate, zoom)
                - Use cyan, purple, and green colors for base pairs
                - Auto-rotate slowly when not being interacted with
            */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 rounded-3xl flex items-center justify-center backdrop-blur-sm">
              <div className="text-center space-y-4">
                <Dna className="w-24 h-24 mx-auto text-primary animate-pulse" />
                <p className="text-muted-foreground">3D DNA Model Placeholder</p>
              </div>
            </div>
          </div>
        </div>

        {/* Section Cards */}
        <div className="mt-24 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link to="/dna-structure" className="group">
            <div className="p-6 bg-card rounded-2xl border border-border hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Dna className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-primary">DNA Structure</h3>
              <p className="text-muted-foreground">Explore base pairs, double helix, and molecular composition</p>
            </div>
          </Link>

          <Link to="/chromosomes" className="group">
            <div className="p-6 bg-card rounded-2xl border border-border hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/20">
              <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Activity className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-accent">Chromosomes</h3>
              <p className="text-muted-foreground">Navigate from chromatids to nucleotides in 3D space</p>
            </div>
          </Link>

          <Link to="/processes" className="group">
            <div className="p-6 bg-card rounded-2xl border border-border hover:border-secondary transition-all duration-300 hover:shadow-lg hover:shadow-secondary/20">
              <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Book className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-secondary">Biological Processes</h3>
              <p className="text-muted-foreground">Visualize replication, transcription, and translation</p>
            </div>
          </Link>

          <Link to="/diseases" className="group">
            <div className="p-6 bg-card rounded-2xl border border-border hover:border-destructive transition-all duration-300 hover:shadow-lg hover:shadow-destructive/20">
              <div className="w-12 h-12 bg-destructive/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <AlertCircle className="w-6 h-6 text-destructive" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-destructive">Genetic Diseases</h3>
              <p className="text-muted-foreground">Understand mutations and inheritance patterns</p>
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default Home;
