import { useState } from "react";
import Navigation from "@/components/Navigation";
import ChromosomeEmbedViewer from "@/components/Chromosome/ChromosomeEmbedViewer";
import { chromosome17, ChromosomeSegment } from "@/data/chromosome17";

const ChromosomeExplorer = () => {
  const [activeSegment, setActiveSegment] = useState<ChromosomeSegment | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      <main className="container mx-auto px-6 pt-24 pb-12 space-y-8">
        <div className="flex flex-col gap-2">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/30 w-fit">
            Chromosome 17 Explorer
          </div>
          <h1 className="text-4xl font-bold">Interactive Chromosome Model</h1>
          <p className="text-muted-foreground max-w-3xl">
            Hover over each band to learn about genes and diseases associated with Chromosome 17.
            The 3D model showcases p-arm, centromere, and q-arm regions with accurate banding.
          </p>
        </div>

        <div className="grid lg:grid-cols-[2fr,1fr] gap-6">
          <div className="relative h-[600px]">
            <ChromosomeEmbedViewer onHover={setActiveSegment} />

            {activeSegment ? (
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/70 text-white px-6 py-4 rounded-2xl backdrop-blur-sm shadow-lg w-[90%] max-w-lg">
                <div className="text-sm uppercase tracking-wide text-primary/80">{activeSegment.label}</div>
                <h3 className="text-2xl font-bold mt-1">{activeSegment.genes.join(", ") || "Structural Region"}</h3>
                <p className="text-sm text-slate-200 mt-2">
                  {activeSegment.diseases.length > 0
                    ? activeSegment.diseases.join(" • ")
                    : "No major disease associations recorded for this band."}
                </p>
              </div>
            ) : (
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/40 text-white px-6 py-4 rounded-2xl backdrop-blur-sm text-center">
                Hover any region to view details
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="p-6 rounded-2xl border border-border bg-card">
              <h2 className="text-xl font-bold mb-4">Band Reference</h2>
              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                {chromosome17.map((segment) => (
                  <button
                    key={segment.id}
                    onMouseEnter={() => setActiveSegment(segment)}
                    onMouseLeave={() => setActiveSegment(null)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors ${
                      activeSegment?.id === segment.id ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">{segment.label}</span>
                      <span className="text-xs uppercase text-muted-foreground">{segment.type}-arm</span>
                    </div>
                    <div className="text-sm text-muted-foreground mt-2">
                      Genes: {segment.genes.length ? segment.genes.join(", ") : "—"}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {segment.diseases.length ? segment.diseases.join(" • ") : "No major diseases recorded"}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ChromosomeExplorer;

