import React, { useMemo, useState } from "react";
import { AlertCircle, Dna, Info } from "lucide-react";

type BandInfo = {
  id: string;
  label: string;
  diseases: string[];
  color: string;
};

const bandPalette = [
  "#14b8a6", // primary cyan
  "#0ea5e9", // bright blue
  "#9333ea", // purple
  "#22d3ee", // light teal
  "#7c3aed"  // deep purple
];

const buildBand = (id: string, label: string, diseases: string[], colorIndex: number): BandInfo => ({
  id,
  label,
  diseases,
  color: bandPalette[colorIndex % bandPalette.length]
});

const chromosomeData = {
  pArm: [
    buildBand("p14.1", "p14.1", ["Autism spectrum disorders", "Developmental delays"], 0),
    buildBand("p15.3-1", "p15.3", ["Prader-Willi syndrome (paternal)", "Angelman syndrome (maternal)"], 1),
    buildBand("p15.3-2", "p15.3", ["Developmental coordination disorder"], 2),
    buildBand("p15.2", "p15.2", ["Developmental delays", "Growth disorders"], 3),
    buildBand("p13.1", "p13.1", ["Retinoblastoma (eye cancer)", "Osteosarcoma (bone cancer)"], 4),
    buildBand("p14.2", "p14.2", ["Intellectual disability syndromes"], 0),
    buildBand("p14.1-2", "p14.1", ["Autism spectrum disorders"], 1),
    buildBand("p13.2", "p13.2", ["Bladder cancer susceptibility"], 2),
    buildBand("p11.1", "p11.1", ["Rett syndrome (MECP2)", "Neurological disorders"], 3),
    buildBand("p16.3", "p16.3", ["Rubinstein-Taybi syndrome", "Polycystic kidney disease"], 4),
    buildBand("p11-r", "p11", ["Kallmann syndrome", "Hypogonadotropic hypogonadism"], 0),
    buildBand("p12-r", "p12", ["Achondroplasia (dwarfism)", "Thanatophoric dysplasia"], 1),
    buildBand("15.3", "15.3", ["Developmental disorders"], 2),
    buildBand("114", "114", ["Beta-thalassemia", "Sickle cell disease", "Hemoglobin disorders"], 3),
    buildBand("118", "118", ["Niemann-Pick disease", "Gaucher disease"], 4)
  ],
  qArm: [
    buildBand("q11-l", "q11", ["DiGeorge syndrome", "Velocardiofacial syndrome", "Cat eye syndrome"], 0),
    buildBand("q11-r", "q11", ["DiGeorge syndrome", "Conotruncal anomaly face syndrome"], 1),
    buildBand("p12-l", "p12", ["Noonan syndrome", "LEOPARD syndrome"], 2),
    buildBand("q23.1", "q23.1", ["Phelan-McDermid syndrome", "Autism spectrum disorders", "Severe developmental delays"], 3),
    buildBand("p131.1", "p131.1", ["Chronic myeloid leukemia (CML)", "Philadelphia chromosome disorders"], 4),
    buildBand("23.2.1", "23.2.1", ["Schizophrenia susceptibility"], 0),
    buildBand("211.3", "211.3", ["Breast cancer (BRCA2)", "Ovarian cancer susceptibility"], 1),
    buildBand("23.1.3", "23.1.3", ["Intellectual disability"], 2),
    buildBand("221.2.2", "221.2.2", ["Familial adenomatous polyposis", "Colorectal cancer"], 3),
    buildBand("26.2.4", "26.2.4", ["Epilepsy syndromes"], 4),
    buildBand("222.1", "222.1", ["Neurofibromatosis type 2", "Meningioma susceptibility"], 0),
    buildBand("25.1.3", "25.1.3", ["Hearing loss disorders"], 1),
    buildBand("224.1", "224.1", ["Tuberous sclerosis", "Cardiac rhabdomyomas"], 2),
    buildBand("26.2.3", "26.2.3", ["Dystonia"], 3),
    buildBand("226.2", "226.2", ["Ataxia telangiectasia", "Immune deficiency disorders"], 4),
    buildBand("27.2.2", "27.2.2", ["Myotonic dystrophy", "Muscle weakness disorders"], 0),
    buildBand("26.5", "26.5", ["Waardenburg syndrome", "Hearing loss with pigmentation changes"], 1),
    buildBand("27.23", "27.23", ["Spinocerebellar ataxia"], 2),
    buildBand("26.1", "26.1", ["Long QT syndrome", "Cardiac arrhythmias"], 3),
    buildBand("228", "228", ["Hemophilia (X chromosome)", "Duchenne muscular dystrophy (X chromosome)"], 4)
  ]
};

const InteractiveChromosome = () => {
  const [hoveredBand, setHoveredBand] = useState<string | null>(null);
  const [selectedBand, setSelectedBand] = useState<string | null>(null);

  const allBands = useMemo(() => [...chromosomeData.pArm, ...chromosomeData.qArm], []);

  const ChromosomeBand = ({ band, side }: { band: BandInfo; side: "left" | "right" }) => {
    const isHovered = hoveredBand === band.id;
    const isSelected = selectedBand === band.id;

    return (
      <div
        className="relative cursor-pointer transition-all duration-200"
        onMouseEnter={() => setHoveredBand(band.id)}
        onMouseLeave={() => setHoveredBand(null)}
        onClick={() => setSelectedBand(isSelected ? null : band.id)}
      >
        <div
          className={`h-6 border-t border-border transition-all duration-200 rounded-full ${
            isHovered || isSelected ? "opacity-100 scale-[1.03]" : "opacity-80"
          }`}
          style={{
            backgroundColor: band.color,
            boxShadow: isHovered || isSelected ? "0 0 12px rgba(13, 148, 136, 0.6)" : "none"
          }}
        />
        <span
          className={`absolute text-xs transition-all duration-200 ${
            side === "left" ? "-left-16 text-right" : "-right-16 text-left"
          } top-1/2 -translate-y-1/2 ${
            isHovered || isSelected ? "text-primary font-semibold" : "text-muted-foreground"
          }`}
        >
          {band.label}
        </span>
      </div>
    );
  };

  const InfoPanel = ({ band }: { band: string | null }) => {
    if (!band) return null;
    const bandData = allBands.find((b) => b.id === band);
    if (!bandData) return null;
    return (
      <div className="bg-gradient-to-br from-primary/10 to-secondary/10 backdrop-blur border border-primary/30 rounded-2xl p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Dna className="text-primary" size={26} />
          <h3 className="text-2xl font-bold text-primary">Band: {bandData.label}</h3>
        </div>
        <div className="space-y-3">
          <div className="flex items-start gap-2">
            <AlertCircle className="text-secondary mt-1 flex-shrink-0" size={20} />
            <div>
              <h4 className="text-lg font-semibold text-secondary mb-2">Associated Diseases:</h4>
              <ul className="space-y-2">
                {bandData.diseases.map((disease, idx) => (
                  <li key={idx} className="text-sm text-muted-foreground pl-4 border-l-2 border-secondary/40">
                    {disease}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-card border border-border rounded-2xl p-6 shadow-lg">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex flex-col w-16" />
              <div className="relative">
                <div className="text-center mb-2">
                  <span className="text-primary font-bold text-lg">p</span>
                  <div className="text-xs text-muted-foreground">(Short arm)</div>
                </div>
                <div className="w-32 space-y-0.5">
                  {chromosomeData.pArm.map((band) => (
                    <ChromosomeBand key={band.id} band={band} side="left" />
                  ))}
                </div>
                <div
                  className="w-32 h-12 bg-gradient-to-r from-destructive to-secondary my-2 rounded-full shadow-lg cursor-pointer transition-all duration-200 hover:scale-105"
                  onMouseEnter={() => setHoveredBand("centromere")}
                  onMouseLeave={() => setHoveredBand(null)}
                  onClick={() => setSelectedBand(selectedBand === "centromere" ? null : "centromere")}
                >
                  <div className="flex items-center justify-center h-full">
                    <span className="text-background font-bold text-xs tracking-wider">Centromere</span>
                  </div>
                </div>
                <div className="w-32 space-y-0.5">
                  {chromosomeData.qArm.map((band) => (
                    <ChromosomeBand key={band.id} band={band} side="left" />
                  ))}
                </div>
                <div className="text-center mt-2">
                  <span className="text-secondary font-bold text-lg">q</span>
                  <div className="text-xs text-muted-foreground">(Long arm)</div>
                </div>
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-36 h-8 bg-gradient-to-b from-primary/30 to-transparent rounded-t-full border-t border-primary/40" />
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-36 h-8 bg-gradient-to-t from-primary/30 to-transparent rounded-b-full border-b border-primary/40" />
              </div>
              <div className="flex flex-col w-16" />
            </div>
            <div className="mt-8 pt-5 border-t border-border">
              <h3 className="text-sm font-semibold text-muted-foreground mb-3">Legend</h3>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-primary/30 border border-primary/40 rounded-full" />
                  <span className="text-muted-foreground">Telomeres</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-gradient-to-r from-destructive to-secondary rounded-full" />
                  <span className="text-muted-foreground">Centromere</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-primary/60 rounded-full" />
                  <span className="text-muted-foreground">Gene-rich regions</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-secondary/70 rounded-full" />
                  <span className="text-muted-foreground">Dense gene regions</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-1">
          {selectedBand === "centromere" ? (
            <div className="bg-gradient-to-br from-destructive/10 to-secondary/10 border border-destructive/40 rounded-2xl p-6 shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <Dna className="text-destructive" size={26} />
                <h3 className="text-2xl font-bold text-destructive">Centromere</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Constricted region that keeps sister chromatids together and ensures accurate chromosome segregation
                during cell division.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="pl-4 border-l-2 border-destructive/50">Centromere instability syndromes</li>
                <li className="pl-4 border-l-2 border-destructive/50">Roberts syndrome</li>
                <li className="pl-4 border-l-2 border-destructive/50">Chromosome segregation disorders</li>
                <li className="pl-4 border-l-2 border-destructive/50">Increased aneuploidy risk</li>
              </ul>
            </div>
          ) : selectedBand ? (
            <InfoPanel band={selectedBand} />
          ) : (
            <div className="bg-card border border-border rounded-2xl p-6 shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <Info className="text-primary" size={26} />
                <h3 className="text-xl font-bold text-primary">How to explore</h3>
              </div>
              <div className="space-y-3 text-sm text-muted-foreground">
                <p>
                  <span className="font-semibold text-secondary">Hover</span> over any chromosome band to highlight it.
                </p>
                <p>
                  <span className="font-semibold text-secondary">Click</span> a band to view diseases linked to that
                  region.
                </p>
                <p>
                  <span className="font-semibold text-secondary">Click again</span> to deselect and return to this help
                  panel.
                </p>
              </div>
              <div className="mt-5 p-4 bg-primary/5 rounded-xl border border-primary/20 text-xs text-muted-foreground space-y-1">
                <div>• p arm = short arm (top)</div>
                <div>• q arm = long arm (bottom)</div>
                <div>• Band numbers follow the centromere outward</div>
                <div>• Each band contains multiple genes</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InteractiveChromosome;

