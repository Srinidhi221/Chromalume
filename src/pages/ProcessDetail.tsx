import Navigation from "@/components/Navigation";
import { useParams } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const processesData = {
  replication: {
    name: "DNA Replication",
    color: "primary",
    overview: "DNA replication is the biological process of producing two identical replicas of DNA from one original DNA molecule.",
    subProcesses: [
      {
        name: "Initiation",
        description: "DNA helicase unwinds the double helix, creating a replication fork. Origin of replication is recognized.",
        keyMolecules: ["DNA Helicase", "Single-strand binding proteins", "Primase"],
        visualization: "Show helicase unwinding DNA double helix, with replication fork forming"
      },
      {
        name: "Elongation - Leading Strand",
        description: "DNA polymerase III continuously synthesizes the leading strand in the 5' to 3' direction.",
        keyMolecules: ["DNA Polymerase III", "DNA Clamp", "Nucleotides"],
        visualization: "Show continuous synthesis of leading strand with DNA polymerase moving"
      },
      {
        name: "Elongation - Lagging Strand",
        description: "The lagging strand is synthesized discontinuously as Okazaki fragments in the opposite direction.",
        keyMolecules: ["DNA Polymerase III", "Primase", "DNA Ligase"],
        visualization: "Show Okazaki fragments being synthesized and joined together"
      },
      {
        name: "Termination",
        description: "DNA polymerase I removes RNA primers and fills gaps. DNA ligase seals the nicks.",
        keyMolecules: ["DNA Polymerase I", "DNA Ligase"],
        visualization: "Show final sealing of DNA strands and formation of two complete DNA molecules"
      }
    ]
  },
  transcription: {
    name: "Transcription",
    color: "secondary",
    overview: "Transcription is the process by which genetic information in DNA is used to produce a complementary RNA strand.",
    subProcesses: [
      {
        name: "Initiation",
        description: "RNA polymerase binds to the promoter region on DNA. Transcription factors help position RNA polymerase.",
        keyMolecules: ["RNA Polymerase", "Transcription Factors", "Promoter DNA"],
        visualization: "Show RNA polymerase binding to DNA promoter region"
      },
      {
        name: "Elongation",
        description: "RNA polymerase moves along DNA template strand, synthesizing mRNA in the 5' to 3' direction.",
        keyMolecules: ["RNA Polymerase", "RNA Nucleotides", "DNA Template"],
        visualization: "Show RNA polymerase moving and adding nucleotides to growing mRNA strand"
      },
      {
        name: "Termination",
        description: "RNA polymerase reaches a termination signal, releases the mRNA transcript, and detaches from DNA.",
        keyMolecules: ["RNA Polymerase", "Terminator Sequence", "Complete mRNA"],
        visualization: "Show mRNA being released from RNA polymerase and DNA rewinding"
      },
      {
        name: "RNA Processing",
        description: "In eukaryotes, the pre-mRNA is modified: 5' cap added, 3' poly-A tail added, and introns spliced out.",
        keyMolecules: ["Spliceosome", "5' Cap", "Poly-A Tail"],
        visualization: "Show introns being removed and exons joined, caps being added"
      }
    ]
  },
  translation: {
    name: "Translation",
    color: "accent",
    overview: "Translation is the process in which ribosomes synthesize proteins using the genetic information carried by mRNA.",
    subProcesses: [
      {
        name: "Initiation",
        description: "Small ribosomal subunit binds to mRNA. Start codon (AUG) is recognized, and initiator tRNA binds.",
        keyMolecules: ["Ribosome", "mRNA", "Initiator tRNA", "Start Codon"],
        visualization: "Show ribosome assembling on mRNA at start codon with first tRNA"
      },
      {
        name: "Elongation",
        description: "tRNA molecules bring amino acids to ribosome. Peptide bonds form between amino acids as ribosome moves along mRNA.",
        keyMolecules: ["Ribosome", "tRNA", "Amino Acids", "Growing Polypeptide"],
        visualization: "Show tRNAs entering ribosome, amino acids being joined, chain growing"
      },
      {
        name: "Translocation",
        description: "Ribosome shifts three nucleotides down mRNA. Empty tRNA exits, and new tRNA enters.",
        keyMolecules: ["Ribosome", "mRNA", "tRNA", "Elongation Factors"],
        visualization: "Show ribosome moving along mRNA, tRNAs cycling through"
      },
      {
        name: "Termination",
        description: "Stop codon is reached. Release factors bind, polypeptide chain is released, and ribosome dissociates.",
        keyMolecules: ["Release Factors", "Stop Codon", "Complete Protein"],
        visualization: "Show protein being released from ribosome when stop codon is reached"
      }
    ]
  }
};

const ProcessDetail = () => {
  const { processId } = useParams<{ processId: string }>();
  const [currentStep, setCurrentStep] = useState(0);
  
  const processData = processId ? processesData[processId as keyof typeof processesData] : null;

  if (!processData) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navigation />
        <div className="container mx-auto px-6 pt-24">
          <h1 className="text-4xl font-bold">Process not found</h1>
        </div>
      </div>
    );
  }

  const currentSubProcess = processData.subProcesses[currentStep];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <main className="container mx-auto px-6 pt-24 pb-12">
        <div className="mb-8">
          <div className={`inline-block px-4 py-2 bg-${processData.color}/10 text-${processData.color} rounded-full text-sm font-medium border border-${processData.color}/30 mb-4`}>
            Biological Processes → {processData.name}
          </div>
          <h1 className="text-5xl font-bold mb-4">
            <span className={`text-${processData.color}`}>{processData.name}</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            {processData.overview}
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8 flex items-center justify-between gap-2 overflow-x-auto pb-4">
          {processData.subProcesses.map((step, index) => (
            <button
              key={index}
              onClick={() => setCurrentStep(index)}
              className={`flex-1 min-w-[200px] p-4 rounded-xl transition-all duration-300 ${
                currentStep === index
                  ? `bg-${processData.color}/20 border-2 border-${processData.color}`
                  : 'bg-card border border-border hover:border-primary/50'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  currentStep === index ? `bg-${processData.color} text-${processData.color}-foreground` : 'bg-muted'
                }`}>
                  {index + 1}
                </div>
                <span className="font-bold text-sm">{step.name}</span>
              </div>
              {currentStep === index && (
                <p className="text-xs text-muted-foreground text-left">{step.description}</p>
              )}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* 3D Visualization Section */}
          <div className="space-y-6">
            <div className="relative h-[500px]">
              {/* === EMBED 3D PROCESS VISUALIZATION HERE === */}
              {/* This is where your 3D visualization for the current subprocess should be embedded */}
              {/* Features needed:
                  - Animated 3D visualization of the current step
                  - Show molecules involved in the process
                  - Animate the molecular interactions
                  - Color-code different molecules
                  - Play/pause controls
                  - Ability to rotate and zoom
                  - Highlight key events in the process
              */}
              <div className={`absolute inset-0 bg-gradient-to-br from-${processData.color}/20 via-${processData.color}/10 to-transparent rounded-3xl flex items-center justify-center backdrop-blur-sm border-2 border-${processData.color}/30`}>
                <div className="text-center space-y-4">
                  <div className="text-6xl mb-4">
                    {processId === 'replication' && '🧬'}
                    {processId === 'transcription' && '📜'}
                    {processId === 'translation' && '⚡'}
                  </div>
                  <p className={`text-${processData.color} font-bold text-2xl`}>
                    {currentSubProcess.name}
                  </p>
                  <p className="text-muted-foreground text-sm max-w-md">
                    {currentSubProcess.visualization}
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                disabled={currentStep === 0}
                className={`border-${processData.color} text-${processData.color} hover:bg-${processData.color}/10`}
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous Step
              </Button>
              
              <span className="text-sm text-muted-foreground">
                Step {currentStep + 1} of {processData.subProcesses.length}
              </span>
              
              <Button
                variant="outline"
                onClick={() => setCurrentStep(Math.min(processData.subProcesses.length - 1, currentStep + 1))}
                disabled={currentStep === processData.subProcesses.length - 1}
                className={`border-${processData.color} text-${processData.color} hover:bg-${processData.color}/10`}
              >
                Next Step
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>

          {/* Information Panel */}
          <div className="space-y-6">
            <div className={`p-6 rounded-2xl border-2 bg-${processData.color}/10 border-${processData.color}/30`}>
              <h2 className={`text-3xl font-bold mb-3 text-${processData.color}`}>
                {currentSubProcess.name}
              </h2>
              <p className="text-lg text-foreground">
                {currentSubProcess.description}
              </p>
            </div>

            <div className="p-6 bg-card rounded-2xl border border-border">
              <h3 className="text-xl font-bold mb-4">Key Molecules Involved</h3>
              <div className="space-y-3">
                {currentSubProcess.keyMolecules.map((molecule, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                    <div className={`w-2 h-2 rounded-full mt-2 bg-${processData.color}`} />
                    <span className="font-medium">{molecule}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-card rounded-2xl border border-border">
              <h3 className="text-xl font-bold mb-4">Process Overview</h3>
              <div className="space-y-3">
                {processData.subProcesses.map((step, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-lg transition-all ${
                      index === currentStep
                        ? `bg-${processData.color}/20 border border-${processData.color}`
                        : 'bg-muted/30'
                    }`}
                  >
                    <div className="font-medium mb-1">{step.name}</div>
                    <div className="text-sm text-muted-foreground">{step.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProcessDetail;
