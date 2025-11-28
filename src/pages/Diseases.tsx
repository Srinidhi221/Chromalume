import Navigation from "@/components/Navigation";
import { useState } from "react";
import { AlertCircle, Dna, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import PunnettSquare3D from "@/components/PunnettSquare3D";
import InteractiveChromosome from "@/components/InteractiveChromosome";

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
    color: "warning",
    summary: "Inability to distinguish certain colors, usually red and green",
    symptoms: ["Difficulty distinguishing colors", "Usually affects males", "Present from birth"],
    mutation: "Mutations in red or green photopigment genes"
  }
];

const diseaseEmbeds: Record<string, string> = {
  "Cystic Fibrosis": "/cftr-comparison.html",
  "Huntington's Disease": "/htt-comparison.html",
  "Sickle Cell Anemia": "/hbs-comparison.html",
  "Down Syndrome": "/dyrk1a-comparison.html",
  Hemophilia: "/hemophilia-comparison.html",
  "Color Blindness": "/colorblindness-comparison.html"
};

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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {geneticDiseases.map((disease, index) => (
              <button
                key={disease.name}
                onClick={() => setSelectedDisease(disease)}
                className={`text-left p-5 bg-card rounded-2xl border-2 border-border hover:border-${disease.color} transition-all duration-300 hover:shadow-lg hover:shadow-${disease.color}/20 group flex flex-col gap-3`}
              >
                <div className={`w-12 h-12 bg-${disease.color}/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <AlertCircle className={`w-6 h-6 text-${disease.color}`} />
                </div>
                
                <h3 className={`text-xl font-bold mb-2 text-${disease.color}`}>
                  {disease.name}
                </h3>
                
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm">
                    <Dna className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Chromosome {disease.chromosome}</span>
                  </div>
                  <div className="text-xs bg-muted/50 px-2 py-1 rounded inline-block">
                    {disease.type}
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground line-clamp-2 flex-1">
                  {disease.summary}
                </p>
                
                <div className={`text-${disease.color} text-sm font-medium`}>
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
              <h3 className="text-xl font-bold mb-4">3D Punnett Square</h3>
              <div className="relative h-[400px] rounded-xl overflow-hidden bg-background">
                {selectedPattern === 1 ? (
                  <PunnettSquare3D pattern="recessive" />
                ) : selectedPattern === 0 ? (
                  <PunnettSquare3D pattern="dominant" />
                ) : selectedPattern === 2 ? (
                  <PunnettSquare3D pattern="xDominant" />
                ) : (
                  <PunnettSquare3D pattern="xRecessive" />
                )}
              </div>
              <div className="mt-4 flex items-center justify-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#55ff7e]" />
                  <span className="text-muted-foreground">Healthy</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#ffd93b]" />
                  <span className="text-muted-foreground">Carrier</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-[#ff3b3b]" />
                  <span className="text-muted-foreground">Affected</span>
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
          <p className="text-muted-foreground mb-4">
            This is a metaphase chromosome in condensed form—the stage during cell division when chromosomes are
            maximally compacted and visible under a microscope. This ideogram is based on the G-banding pattern observed
            during metaphase.
          </p>
          <div className="p-4 bg-card rounded-2xl border border-border max-h-[900px] overflow-auto">
            <InteractiveChromosome />
          </div>
        </div>

        {/* Disease Detail Modal */}
        <Dialog open={selectedDisease !== null} onOpenChange={() => setSelectedDisease(null)}>
          <DialogContent className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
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

                  <div className="relative h-[320px]">
                    {diseaseEmbeds[selectedDisease.name] ? (
                      <iframe
                        title={`${selectedDisease.name} Protein Comparison`}
                        src={diseaseEmbeds[selectedDisease.name]}
                        className="absolute inset-0 w-full h-full rounded-xl border border-border"
                        allow="autoplay; fullscreen"
                      />
                    ) : (
                      <div className={`absolute inset-0 bg-${selectedDisease.color}/10 rounded-xl flex items-center justify-center border border-${selectedDisease.color}/30`}>
                        <p className="text-muted-foreground">Protein Function Comparison Animation</p>
                      </div>
                    )}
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
