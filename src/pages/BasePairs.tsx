import Navigation from "@/components/Navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";

const basePairsData = [
  {
    name: "Adenine",
    symbol: "A",
    type: "Purine",
    color: "primary",
    pairs: "Thymine (T)",
    description: "A purine base with a double-ring structure. Forms two hydrogen bonds with thymine.",
    structure: [
      "Molecular Formula: C₅H₅N₅",
      "Contains: 5 Carbon atoms, 5 Nitrogen atoms, 5 Hydrogen atoms",
      "Structure: Fused double ring (purine)",
      "Hydrogen Bonds: Forms 2 H-bonds with Thymine"
    ]
  },
  {
    name: "Thymine",
    symbol: "T",
    type: "Pyrimidine",
    color: "secondary",
    pairs: "Adenine (A)",
    description: "A pyrimidine base with a single-ring structure. Forms two hydrogen bonds with adenine.",
    structure: [
      "Molecular Formula: C₅H₆N₂O₂",
      "Contains: 5 Carbon atoms, 6 Hydrogen atoms, 2 Nitrogen atoms, 2 Oxygen atoms",
      "Structure: Single six-membered ring (pyrimidine)",
      "Hydrogen Bonds: Forms 2 H-bonds with Adenine"
    ]
  },
  {
    name: "Cytosine",
    symbol: "C",
    type: "Pyrimidine",
    color: "accent",
    pairs: "Guanine (G)",
    description: "A pyrimidine base with a single-ring structure. Forms three hydrogen bonds with guanine.",
    structure: [
      "Molecular Formula: C₄H₅N₃O",
      "Contains: 4 Carbon atoms, 5 Hydrogen atoms, 3 Nitrogen atoms, 1 Oxygen atom",
      "Structure: Single six-membered ring (pyrimidine)",
      "Hydrogen Bonds: Forms 3 H-bonds with Guanine"
    ]
  },
  {
    name: "Guanine",
    symbol: "G",
    type: "Purine",
    color: "primary",
    pairs: "Cytosine (C)",
    description: "A purine base with a double-ring structure. Forms three hydrogen bonds with cytosine.",
    structure: [
      "Molecular Formula: C₅H₅N₅O",
      "Contains: 5 Carbon atoms, 5 Hydrogen atoms, 5 Nitrogen atoms, 1 Oxygen atom",
      "Structure: Fused double ring (purine)",
      "Hydrogen Bonds: Forms 3 H-bonds with Cytosine"
    ]
  }
];

const BasePairs = () => {
  const [selectedBase, setSelectedBase] = useState(0);
  const [hoveredAtom, setHoveredAtom] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <main className="container mx-auto px-6 pt-24 pb-12">
        <div className="mb-8">
          <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/30 mb-4">
            DNA Structure → Base Pairs
          </div>
          <h1 className="text-5xl font-bold mb-4">
            <span className="text-primary">Nitrogenous</span>
            <br />
            <span className="text-secondary">Base Pairs</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            The four nitrogenous bases that form the genetic code. Adenine pairs with Thymine, and Cytosine pairs with Guanine.
          </p>
        </div>

        {/* Base Selection Tabs */}
        <div className="flex gap-4 mb-8 overflow-x-auto pb-4">
          {basePairsData.map((base, index) => (
            <button
              key={base.name}
              onClick={() => setSelectedBase(index)}
              className={cn(
                "flex items-center gap-3 px-6 py-3 rounded-xl transition-all duration-300 whitespace-nowrap",
                selectedBase === index
                  ? `bg-${base.color}/20 border-2 border-${base.color} text-${base.color}`
                  : "bg-card border border-border hover:border-primary/50"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center text-xl font-bold",
                `bg-${base.color}/30 text-${base.color}`
              )}>
                {base.symbol}
              </div>
              <div className="text-left">
                <div className="font-bold">{base.name}</div>
                <div className="text-xs text-muted-foreground">{base.type}</div>
              </div>
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* 3D Model Section */}
          <div className="space-y-6">
            <div className="relative h-[500px]">
              {/* === EMBED 3D CHEMICAL STRUCTURE MODEL HERE === */}
              {/* This is where your 3D molecular structure for the selected base should be embedded */}
              {/* Features needed:
                  - Display 3D molecular structure of selected base (Adenine/Thymine/Cytosine/Guanine)
                  - Color-coded atoms (C, H, N, O)
                  - Interactive rotation and zoom
                  - Hover over atoms to highlight and show element info
                  - Show bonds between atoms
                  - Animate rotation on load
              */}
              <div className={cn(
                "absolute inset-0 rounded-3xl flex items-center justify-center backdrop-blur-sm border-2",
                `bg-gradient-to-br from-${basePairsData[selectedBase].color}/20 via-${basePairsData[selectedBase].color}/10 to-transparent`,
                `border-${basePairsData[selectedBase].color}/30`
              )}>
                <div className="text-center space-y-4">
                  <div className={cn(
                    "text-8xl font-bold mx-auto animate-pulse",
                    `text-${basePairsData[selectedBase].color}`
                  )}>
                    {basePairsData[selectedBase].symbol}
                  </div>
                  <p className="text-muted-foreground font-medium">
                    3D {basePairsData[selectedBase].name} Molecule
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Hover over atoms to see details
                  </p>
                </div>
              </div>
            </div>

            {/* Atom Legend */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-card rounded-xl border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-4 h-4 rounded-full bg-muted" />
                  <span className="font-medium">Carbon (C)</span>
                </div>
                <p className="text-sm text-muted-foreground">Backbone of organic molecules</p>
              </div>
              <div className="p-4 bg-card rounded-xl border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-4 h-4 rounded-full bg-blue-500" />
                  <span className="font-medium">Nitrogen (N)</span>
                </div>
                <p className="text-sm text-muted-foreground">Key in forming H-bonds</p>
              </div>
              <div className="p-4 bg-card rounded-xl border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-4 h-4 rounded-full bg-red-500" />
                  <span className="font-medium">Oxygen (O)</span>
                </div>
                <p className="text-sm text-muted-foreground">Electronegative atom</p>
              </div>
              <div className="p-4 bg-card rounded-xl border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-4 h-4 rounded-full bg-white" />
                  <span className="font-medium">Hydrogen (H)</span>
                </div>
                <p className="text-sm text-muted-foreground">Forms hydrogen bonds</p>
              </div>
            </div>
          </div>

          {/* Information Panel */}
          <div className="space-y-6">
            <div className={cn(
              "p-6 rounded-2xl border-2",
              `bg-${basePairsData[selectedBase].color}/10 border-${basePairsData[selectedBase].color}/30`
            )}>
              <h2 className={cn(
                "text-3xl font-bold mb-2",
                `text-${basePairsData[selectedBase].color}`
              )}>
                {basePairsData[selectedBase].name}
              </h2>
              <p className="text-lg text-muted-foreground mb-4">
                {basePairsData[selectedBase].description}
              </p>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">Pairs with:</span>
                <span className="font-bold">{basePairsData[selectedBase].pairs}</span>
              </div>
            </div>

            <div className="p-6 bg-card rounded-2xl border border-border">
              <h3 className="text-xl font-bold mb-4">Molecular Structure</h3>
              <div className="space-y-3">
                {basePairsData[selectedBase].structure.map((detail, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <div className={cn(
                      "w-1.5 h-1.5 rounded-full mt-2",
                      `bg-${basePairsData[selectedBase].color}`
                    )} />
                    <span className="text-muted-foreground">{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-card rounded-2xl border border-border">
              <h3 className="text-xl font-bold mb-4">Base Pairing Rules</h3>
              <div className="space-y-4">
                <div>
                  <div className="font-medium mb-2 text-primary">Purines (Double Ring)</div>
                  <p className="text-sm text-muted-foreground">Adenine (A) and Guanine (G) have two fused rings</p>
                </div>
                <div>
                  <div className="font-medium mb-2 text-secondary">Pyrimidines (Single Ring)</div>
                  <p className="text-sm text-muted-foreground">Thymine (T) and Cytosine (C) have one six-membered ring</p>
                </div>
                <div>
                  <div className="font-medium mb-2 text-accent">Complementary Pairing</div>
                  <p className="text-sm text-muted-foreground">A pairs with T (2 H-bonds), C pairs with G (3 H-bonds)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BasePairs;
