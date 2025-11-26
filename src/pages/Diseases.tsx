import Navigation from "@/components/Navigation";
import { useState } from "react";
import { AlertCircle, Dna, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const geneticDiseases = [
  {
    name: "Cystic Fibrosis",
    gene: "CFTR",
    chromosome: "7",
    type: "Autosomal Recessive",
    color: "primary",
    summary: "A disease that causes thick mucus buildup in lungs and digestive system",
    symptoms: ["Persistent cough", "Frequent lung infections", "Difficulty breathing", "Poor growth"],
    mutation: "Deletion of phenylalanine at position 508 (ΔF508)"
  },
  {
    name: "Sickle Cell Anemia",
    gene: "HBB",
    chromosome: "11",
    type: "Autosomal Recessive",
    color: "destructive",
    summary: "Red blood cells become sickle-shaped, blocking blood flow",
    symptoms: ["Anemia", "Pain episodes", "Swelling", "Frequent infections"],
    mutation: "Point mutation in beta-globin gene (GAG → GTG)"
  },
  {
    name: "Huntington's Disease",
    gene: "HTT",
    chromosome: "4",
    type: "Autosomal Dominant",
    color: "secondary",
    summary: "Progressive brain disorder causing uncontrolled movements and cognitive decline",
    symptoms: ["Involuntary movements", "Cognitive decline", "Psychiatric problems", "Difficulty swallowing"],
    mutation: "CAG trinucleotide repeat expansion"
  },
  {
    name: "Down Syndrome",
    gene: "Chromosome 21",
    chromosome: "21",
    type: "Chromosomal",
    color: "accent",
    summary: "Extra copy of chromosome 21 causing developmental delays",
    symptoms: ["Intellectual disability", "Distinctive facial features", "Heart defects", "Delayed development"],
    mutation: "Trisomy 21 (three copies of chromosome 21)"
  },
  {
    name: "Hemophilia",
    gene: "F8 or F9",
    chromosome: "X",
    type: "X-linked Recessive",
    color: "primary",
    summary: "Blood doesn't clot properly due to missing clotting factors",
    symptoms: ["Excessive bleeding", "Easy bruising", "Joint pain", "Blood in urine"],
    mutation: "Mutations in factor VIII or IX genes"
  },
  {
    name: "Color Blindness",
    gene: "OPN1LW/OPN1MW",
    chromosome: "X",
    type: "X-linked Recessive",
    color: "secondary",
    summary: "Inability to distinguish certain colors, usually red and green",
    symptoms: ["Difficulty distinguishing colors", "Usually affects males", "Present from birth"],
    mutation: "Mutations in red or green photopigment genes"
  }
];

const inheritancePatterns = [
  {
    name: "Autosomal Dominant",
    description: "Only one mutated copy of gene needed. 50% chance if one parent affected.",
    color: "primary"
  },
  {
    name: "Autosomal Recessive",
    description: "Two mutated copies needed. 25% chance if both parents are carriers.",
    color: "secondary"
  },
  {
    name: "X-linked Dominant",
    description: "Mutation on X chromosome. Affects females more often than males.",
    color: "accent"
  },
  {
    name: "X-linked Recessive",
    description: "Mutation on X chromosome. Mostly affects males.",
    color: "destructive"
  }
];

const Diseases = () => {
  const [selectedDisease, setSelectedDisease] = useState<typeof geneticDiseases[0] | null>(null);
  const [selectedPattern, setSelectedPattern] = useState<number>(0);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <main className="container mx-auto px-6 pt-24 pb-12">
        <div className="mb-12">
          <div className="inline-block px-4 py-2 bg-destructive/10 text-destructive rounded-full text-sm font-medium border border-destructive/30 mb-4">
            Genetic Diseases
          </div>
          <h1 className="text-5xl font-bold mb-4">
            <span className="text-primary">Understanding</span>
            <br />
            <span className="text-destructive">Genetic</span>
            <br />
            <span className="text-secondary">Disorders</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Explore how genetic mutations lead to diseases, understand inheritance patterns, 
            and learn how changes in DNA affect proteins and body functions.
          </p>
        </div>

        {/* Disease Cards Grid */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Common Genetic Disorders</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {geneticDiseases.map((disease, index) => (
              <button
                key={disease.name}
                onClick={() => setSelectedDisease(disease)}
                className={`text-left p-6 bg-card rounded-2xl border-2 border-border hover:border-${disease.color} transition-all duration-300 hover:shadow-lg hover:shadow-${disease.color}/20 group`}
              >
                <div className={`w-12 h-12 bg-${disease.color}/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <AlertCircle className={`w-6 h-6 text-${disease.color}`} />
                </div>
                
                <h3 className={`text-xl font-bold mb-2 text-${disease.color}`}>
                  {disease.name}
                </h3>
                
                <div className="space-y-2 mb-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Dna className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Chromosome {disease.chromosome}</span>
                  </div>
                  <div className="text-xs bg-muted/50 px-2 py-1 rounded inline-block">
                    {disease.type}
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground">
                  {disease.summary}
                </p>
                
                <div className={`mt-4 text-${disease.color} text-sm font-medium`}>
                  Learn More →
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Inheritance Pattern Simulator */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Inheritance Patterns</h2>
          
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            {inheritancePatterns.map((pattern, index) => (
              <button
                key={pattern.name}
                onClick={() => setSelectedPattern(index)}
                className={`p-4 rounded-xl transition-all duration-300 ${
                  selectedPattern === index
                    ? `bg-${pattern.color}/20 border-2 border-${pattern.color}`
                    : 'bg-card border border-border hover:border-primary/50'
                }`}
              >
                <h3 className={`font-bold mb-2 text-${pattern.color}`}>
                  {pattern.name}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {pattern.description}
                </p>
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Punnett Square Visualization */}
            <div className="p-6 bg-card rounded-2xl border border-border">
              <h3 className="text-xl font-bold mb-4">Punnett Square</h3>
              <div className="relative h-[300px]">
                {/* === EMBED INTERACTIVE PUNNETT SQUARE HERE === */}
                {/* This is where an animated Punnett square should be embedded */}
                {/* Features needed:
                    - Interactive 2x2 or 2x4 grid based on inheritance pattern
                    - Show parent genotypes
                    - Animate offspring genotype calculations
                    - Display probability percentages
                    - Color-code affected vs unaffected
                    - Show phenotype ratios
                */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl flex items-center justify-center backdrop-blur-sm border border-border">
                  <div className="text-center">
                    <User className="w-16 h-16 mx-auto mb-4 text-primary" />
                    <p className="text-muted-foreground">Interactive Punnett Square</p>
                    <p className="text-sm text-muted-foreground mt-2">
                      {inheritancePatterns[selectedPattern].name}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Pattern Details */}
            <div className="space-y-4">
              <div className={`p-6 bg-${inheritancePatterns[selectedPattern].color}/10 rounded-2xl border-2 border-${inheritancePatterns[selectedPattern].color}/30`}>
                <h3 className={`text-2xl font-bold mb-3 text-${inheritancePatterns[selectedPattern].color}`}>
                  {inheritancePatterns[selectedPattern].name}
                </h3>
                <p className="text-foreground">
                  {inheritancePatterns[selectedPattern].description}
                </p>
              </div>

              <div className="p-6 bg-card rounded-xl border border-border">
                <h4 className="font-bold mb-3">Related Diseases:</h4>
                <div className="space-y-2">
                  {geneticDiseases
                    .filter(d => d.type === inheritancePatterns[selectedPattern].name)
                    .map(disease => (
                      <div key={disease.name} className="flex items-center gap-2 p-2 bg-muted/50 rounded">
                        <AlertCircle className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">{disease.name}</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Chromosome Explorer */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Chromosome Explorer</h2>
          <div className="p-8 bg-card rounded-2xl border border-border">
            <div className="relative h-[400px]">
              {/* === EMBED 3D KARYOTYPE VISUALIZATION HERE === */}
              {/* This is where a 3D interactive human karyotype should be embedded */}
              {/* Features needed:
                  - Display all 23 chromosome pairs
                  - Click on chromosome to see associated diseases
                  - Highlight mutation locations with glowing markers
                  - Zoom in to see chromosome structure
                  - Show chromosome number labels
                  - Interactive tooltips with disease info
              */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-primary/10 to-secondary/10 rounded-xl flex items-center justify-center backdrop-blur-sm border border-border">
                <div className="text-center space-y-4">
                  <Dna className="w-24 h-24 mx-auto text-accent animate-pulse" />
                  <p className="text-xl font-bold text-accent">3D Human Karyotype</p>
                  <p className="text-muted-foreground">Click chromosomes to explore associated diseases</p>
                  <p className="text-sm text-muted-foreground">23 pairs of chromosomes</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Disease Detail Modal */}
        <Dialog open={selectedDisease !== null} onOpenChange={() => setSelectedDisease(null)}>
          <DialogContent className="max-w-2xl">
            {selectedDisease && (
              <>
                <DialogHeader>
                  <DialogTitle className={`text-3xl font-bold text-${selectedDisease.color}`}>
                    {selectedDisease.name}
                  </DialogTitle>
                </DialogHeader>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="font-bold mb-2">Summary</h3>
                    <p className="text-muted-foreground">{selectedDisease.summary}</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <h4 className="font-bold mb-2">Gene Affected</h4>
                      <p>{selectedDisease.gene}</p>
                    </div>
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <h4 className="font-bold mb-2">Chromosome</h4>
                      <p>Chromosome {selectedDisease.chromosome}</p>
                    </div>
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <h4 className="font-bold mb-2">Inheritance</h4>
                      <p>{selectedDisease.type}</p>
                    </div>
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <h4 className="font-bold mb-2">Mutation Type</h4>
                      <p className="text-sm">{selectedDisease.mutation}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-bold mb-3">Common Symptoms</h3>
                    <div className="grid grid-cols-2 gap-2">
                      {selectedDisease.symptoms.map((symptom, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-muted/50 rounded">
                          <div className={`w-2 h-2 rounded-full bg-${selectedDisease.color}`} />
                          <span className="text-sm">{symptom}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="relative h-[200px]">
                    {/* === EMBED PROTEIN MALFUNCTION ANIMATION HERE === */}
                    {/* Show normal protein function vs mutated protein */}
                    <div className={`absolute inset-0 bg-${selectedDisease.color}/10 rounded-xl flex items-center justify-center border border-${selectedDisease.color}/30`}>
                      <p className="text-muted-foreground">Protein Function Comparison Animation</p>
                    </div>
                  </div>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
};

export default Diseases;
