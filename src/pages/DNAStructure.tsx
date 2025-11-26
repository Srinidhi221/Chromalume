import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import { Dna, Activity } from "lucide-react";

const DNAStructure = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <main className="container mx-auto px-6 pt-24 pb-12">
        <div className="mb-8">
          <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/30 mb-4">
            DNA Structure
          </div>
          <h1 className="text-5xl font-bold mb-4">
            <span className="text-primary">The Double</span>
            <br />
            <span className="text-secondary">Helix</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            DNA (Deoxyribonucleic Acid) is a double helix structure composed of two complementary strands. 
            Each strand consists of a sugar-phosphate backbone and nitrogenous bases.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          {/* 3D Model Section */}
          <div className="relative h-[600px]">
            {/* === EMBED 3D DNA DOUBLE HELIX MODEL HERE === */}
            {/* This is where your interactive 3D DNA double helix model should be embedded */}
            {/* Features needed:
                - Interactive rotation (click and drag)
                - Zoom controls (scroll)
                - Color-coded base pairs (cyan, purple, green)
                - Labeled sugar-phosphate backbone
                - Click on components to highlight and show details
            */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 rounded-3xl flex items-center justify-center backdrop-blur-sm border border-border">
              <div className="text-center space-y-4">
                <Dna className="w-32 h-32 mx-auto text-primary animate-pulse" />
                <p className="text-muted-foreground font-medium">3D DNA Double Helix Model</p>
                <p className="text-sm text-muted-foreground">Click and drag to rotate</p>
              </div>
            </div>
          </div>

          {/* Info Cards */}
          <div className="space-y-6">
            <div className="p-6 bg-card rounded-2xl border border-primary/30">
              <h3 className="text-2xl font-bold text-primary mb-3">Base Pairs</h3>
              <p className="text-muted-foreground mb-4">
                Adenine (A) pairs with Thymine (T), Cytosine (C) pairs with Guanine (G)
              </p>
              <Link 
                to="/dna-structure/base-pairs"
                className="inline-flex items-center text-primary hover:text-primary/80 font-medium"
              >
                Explore Base Pairs →
              </Link>
            </div>

            <div className="p-6 bg-card rounded-2xl border border-secondary/30">
              <h3 className="text-2xl font-bold text-secondary mb-3">Sugar-Phosphate Backbone</h3>
              <p className="text-muted-foreground">
                The structural framework connecting nucleotides in a continuous strand, providing stability to the DNA molecule
              </p>
            </div>

            <div className="p-6 bg-card rounded-2xl border border-accent/30">
              <h3 className="text-2xl font-bold text-accent mb-3">Antiparallel Strands</h3>
              <p className="text-muted-foreground">
                The two strands run in opposite directions (5' to 3' and 3' to 5')
              </p>
            </div>
          </div>
        </div>

        {/* Subsections Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          <Link to="/dna-structure/base-pairs" className="group">
            <div className="p-8 bg-card rounded-2xl border border-border hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 h-full">
              <div className="w-16 h-16 bg-primary/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Dna className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-primary">Base Pairs</h3>
              <p className="text-muted-foreground mb-4">
                Explore the 3D chemical structures of Adenine, Thymine, Cytosine, and Guanine
              </p>
              <span className="text-primary font-medium">Learn More →</span>
            </div>
          </Link>

          <Link to="/chromosomes" className="group">
            <div className="p-8 bg-card rounded-2xl border border-border hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 h-full">
              <div className="w-16 h-16 bg-accent/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Activity className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-accent">Chromosomes</h3>
              <p className="text-muted-foreground mb-4">
                Navigate the hierarchical structure from chromosome to DNA packaging
              </p>
              <span className="text-accent font-medium">Explore Structure →</span>
            </div>
          </Link>

          <Link to="/processes" className="group">
            <div className="p-8 bg-card rounded-2xl border border-border hover:border-secondary transition-all duration-300 hover:shadow-lg hover:shadow-secondary/20 h-full">
              <div className="w-16 h-16 bg-secondary/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Activity className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-secondary">Biological Processes</h3>
              <p className="text-muted-foreground mb-4">
                See DNA in action through replication, transcription, and translation
              </p>
              <span className="text-secondary font-medium">View Processes →</span>
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default DNAStructure;
