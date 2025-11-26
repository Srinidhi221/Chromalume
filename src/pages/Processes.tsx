import Navigation from "@/components/Navigation";
import { Link } from "react-router-dom";
import { Copy, FileText, Zap } from "lucide-react";

const processes = [
  {
    id: "replication",
    name: "DNA Replication",
    icon: Copy,
    color: "primary",
    description: "The process by which DNA makes a copy of itself during cell division",
    keyPoints: [
      "Occurs during S phase of cell cycle",
      "Semi-conservative process",
      "Requires DNA polymerase and helicase",
      "Results in two identical DNA molecules"
    ]
  },
  {
    id: "transcription",
    name: "Transcription",
    icon: FileText,
    color: "secondary",
    description: "DNA is transcribed into messenger RNA (mRNA) to carry genetic information",
    keyPoints: [
      "Occurs in the nucleus",
      "RNA polymerase reads DNA template",
      "Produces mRNA from DNA",
      "mRNA exits nucleus to ribosomes"
    ]
  },
  {
    id: "translation",
    name: "Translation",
    icon: Zap,
    color: "accent",
    description: "mRNA is translated into proteins by ribosomes in the cytoplasm",
    keyPoints: [
      "Occurs at ribosomes",
      "tRNA brings amino acids",
      "Codons specify amino acids",
      "Produces functional proteins"
    ]
  }
];

const Processes = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <main className="container mx-auto px-6 pt-24 pb-12">
        <div className="mb-12">
          <div className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-medium border border-secondary/30 mb-4">
            Central Dogma
          </div>
          <h1 className="text-5xl font-bold mb-4">
            <span className="text-primary">Biological </span>
            <span className="text-secondary">Processes</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Explore the fundamental processes that govern life at the molecular level. 
            From DNA replication to protein synthesis, understand how genetic information flows through living cells.
          </p>
        </div>

        {/* Process Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {processes.map((process) => {
            const Icon = process.icon;
            return (
              <Link
                key={process.id}
                to={`/processes/${process.id}`}
                className="group"
              >
                <div className={`p-8 bg-card rounded-2xl border-2 border-border hover:border-${process.color} transition-all duration-300 hover:shadow-lg hover:shadow-${process.color}/20 h-full`}>
                  <div className={`w-16 h-16 bg-${process.color}/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-8 h-8 text-${process.color}`} />
                  </div>
                  
                  <h3 className={`text-2xl font-bold mb-3 text-${process.color}`}>
                    {process.name}
                  </h3>
                  
                  <p className="text-muted-foreground mb-6">
                    {process.description}
                  </p>
                  
                  <div className="space-y-2">
                    {process.keyPoints.map((point, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full mt-2 bg-${process.color}`} />
                        <span className="text-sm text-muted-foreground">{point}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className={`mt-6 text-${process.color} font-medium flex items-center gap-2`}>
                    Explore Process
                    <span>→</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Central Dogma Visualization */}
        <div className="p-8 bg-card rounded-2xl border border-border">
          <h2 className="text-3xl font-bold mb-6">The Central Dogma of Molecular Biology</h2>
          <div className="relative h-64">
            {/* === EMBED CENTRAL DOGMA FLOW DIAGRAM HERE === */}
            {/* This is where a visual representation of DNA → RNA → Protein should be embedded */}
            {/* Features needed:
                - Animated flow showing DNA → RNA → Protein
                - Interactive elements for each stage
                - Color-coded process steps
                - Click on each step to navigate to detailed process page
            */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-xl flex items-center justify-center backdrop-blur-sm border border-border">
              <div className="flex items-center gap-8">
                <div className="text-center">
                  <div className="w-20 h-20 bg-primary/20 rounded-xl flex items-center justify-center mb-2">
                    <span className="text-3xl">🧬</span>
                  </div>
                  <span className="text-sm font-medium text-primary">DNA</span>
                </div>
                <span className="text-2xl text-muted-foreground">→</span>
                <div className="text-center">
                  <div className="w-20 h-20 bg-secondary/20 rounded-xl flex items-center justify-center mb-2">
                    <span className="text-3xl">📜</span>
                  </div>
                  <span className="text-sm font-medium text-secondary">RNA</span>
                </div>
                <span className="text-2xl text-muted-foreground">→</span>
                <div className="text-center">
                  <div className="w-20 h-20 bg-accent/20 rounded-xl flex items-center justify-center mb-2">
                    <span className="text-3xl">⚡</span>
                  </div>
                  <span className="text-sm font-medium text-accent">Protein</span>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-6 text-muted-foreground">
            The central dogma describes the flow of genetic information: DNA is transcribed into RNA, 
            which is then translated into proteins that perform most cellular functions.
          </p>
        </div>
      </main>
    </div>
  );
};

export default Processes;
