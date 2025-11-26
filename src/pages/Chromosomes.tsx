import Navigation from "@/components/Navigation";
import { useState } from "react";
import { ZoomIn, ZoomOut, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";

const chromosomeStructure = [
  {
    level: "Chromosome",
    description: "X-shaped structure visible during cell division",
    details: "Condensed form of chromatin, consisting of two sister chromatids joined at the centromere"
  },
  {
    level: "Chromatid",
    description: "One half of a replicated chromosome",
    details: "Each chromatid contains identical genetic information"
  },
  {
    level: "Chromatin",
    description: "DNA wrapped around histone proteins",
    details: "Complex of DNA and proteins that forms chromosomes"
  },
  {
    level: "Nucleosome",
    description: "DNA wrapped around histone octamer",
    details: "Basic unit of DNA packaging, with ~147 base pairs wrapped around 8 histone proteins"
  },
  {
    level: "DNA Double Helix",
    description: "Two antiparallel strands",
    details: "Sugar-phosphate backbone with nitrogenous bases"
  },
  {
    level: "Base Pairs",
    description: "A-T and C-G pairs",
    details: "The fundamental units storing genetic information"
  }
];

const chromosomeComponents = [
  {
    name: "Centromere",
    color: "primary",
    description: "The constricted region where sister chromatids are most closely attached",
    function: "Kinetochore attachment point for spindle fibers during cell division"
  },
  {
    name: "Chromatids",
    color: "secondary",
    description: "Two identical copies of DNA joined at the centromere after replication",
    function: "Separate during cell division to become individual chromosomes"
  },
  {
    name: "Chromatin",
    color: "accent",
    description: "DNA wrapped around histone proteins, compacting genetic material",
    function: "Regulates gene expression and protects DNA"
  },
  {
    name: "Telomeres",
    color: "primary",
    description: "Protective caps at the ends of chromosomes",
    function: "Prevent chromosome degradation and fusion with neighboring chromosomes"
  }
];

const Chromosomes = () => {
  const [zoomLevel, setZoomLevel] = useState(0);
  const [selectedComponent, setSelectedComponent] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <main className="container mx-auto px-6 pt-24 pb-12">
        <div className="mb-8">
          <div className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium border border-accent/30 mb-4">
            Chromosome Structure
          </div>
          <h1 className="text-5xl font-bold mb-4">
            <span className="text-primary">Packaged</span>
            <br />
            <span className="text-accent">Genetic</span>
            <br />
            <span className="text-secondary">Information</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Chromosomes are highly organized structures of DNA and proteins. During cell division, DNA condenses into 
            X-shaped chromosomes visible under a microscope.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          {/* 3D Model Section */}
          <div className="space-y-6">
            <div className="relative h-[600px]">
              {/* === EMBED 3D CHROMOSOME MODEL HERE === */}
              {/* This is where your interactive 3D chromosome model should be embedded */}
              {/* Features needed:
                  - Multi-level zoom: Chromosome → Chromatid → Chromatin → Nucleosome → DNA → Base pairs
                  - Click/scroll to zoom in and out between levels
                  - Hover over components to highlight and show tooltips
                  - Smooth transitions between zoom levels
                  - Auto-rotate when not interacting
                  - Color-coded components (centromere, telomeres, chromatids)
                  - Labels appear based on zoom level
              */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-primary/20 to-secondary/20 rounded-3xl flex flex-col items-center justify-center backdrop-blur-sm border-2 border-accent/30">
                <div className="text-center space-y-4 mb-8">
                  <div className="text-6xl font-bold text-accent animate-pulse">🧬</div>
                  <p className="text-muted-foreground font-medium">
                    3D Chromosome Model
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Zoom Level: {chromosomeStructure[zoomLevel].level}
                  </p>
                </div>
                
                {/* Zoom Controls */}
                <div className="flex items-center gap-4">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setZoomLevel(Math.max(0, zoomLevel - 1))}
                    disabled={zoomLevel === 0}
                    className="border-accent text-accent hover:bg-accent/10"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </Button>
                  <div className="px-4 py-2 bg-card rounded-lg border border-border">
                    <span className="text-sm font-medium">{zoomLevel + 1} / {chromosomeStructure.length}</span>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setZoomLevel(Math.min(chromosomeStructure.length - 1, zoomLevel + 1))}
                    disabled={zoomLevel === chromosomeStructure.length - 1}
                    className="border-accent text-accent hover:bg-accent/10"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Current Zoom Level Info */}
            <div className="p-6 bg-card rounded-2xl border-2 border-accent/30">
              <h3 className="text-2xl font-bold text-accent mb-2">
                {chromosomeStructure[zoomLevel].level}
              </h3>
              <p className="text-muted-foreground mb-3">
                {chromosomeStructure[zoomLevel].description}
              </p>
              <p className="text-sm text-muted-foreground">
                {chromosomeStructure[zoomLevel].details}
              </p>
            </div>
          </div>

          {/* Information Panel */}
          <div className="space-y-6">
            <div className="p-6 bg-card rounded-2xl border border-border">
              <h2 className="text-2xl font-bold mb-4">DNA Packaging Overview</h2>
              <p className="text-muted-foreground mb-6">
                DNA packaging is a hierarchical process that compresses approximately 2 meters of DNA into a nucleus 
                that is only 10 micrometers in diameter. This incredible feat of molecular engineering involves multiple 
                levels of organization.
              </p>
              
              <div className="space-y-4">
                {chromosomeStructure.map((level, index) => (
                  <button
                    key={level.level}
                    onClick={() => setZoomLevel(index)}
                    className={`w-full text-left p-4 rounded-xl transition-all duration-300 ${
                      zoomLevel === index
                        ? 'bg-accent/20 border-2 border-accent'
                        : 'bg-muted/50 border border-border hover:border-accent/50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold">{level.level}</span>
                      <span className="text-xs text-muted-foreground">Level {index + 1}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{level.description}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Chromosome Components */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-6">Chromosome Components</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {chromosomeComponents.map((component, index) => (
              <div
                key={component.name}
                onMouseEnter={() => setSelectedComponent(index)}
                onMouseLeave={() => setSelectedComponent(null)}
                className={`p-6 bg-card rounded-2xl border-2 transition-all duration-300 cursor-pointer ${
                  selectedComponent === index
                    ? `border-${component.color} shadow-lg shadow-${component.color}/20`
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <h3 className={`text-xl font-bold mb-3 text-${component.color}`}>
                  {component.name}
                </h3>
                <p className="text-muted-foreground mb-3">
                  {component.description}
                </p>
                <div className="pt-3 border-t border-border">
                  <span className="text-sm font-medium text-muted-foreground">Function: </span>
                  <span className="text-sm">{component.function}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Chromosomes;
