import { useMemo } from "react";
import { chromosome17, ChromosomeSegment } from "@/data/chromosome17";

interface ChromosomeEmbedViewerProps {
  onHover: (segment: ChromosomeSegment | null) => void;
}

const ChromosomeEmbedViewer = ({ onHover }: ChromosomeEmbedViewerProps) => {
  const segmentsWithOffsets = useMemo(() => {
    let cursor = 0;
    const gap = 0.1;

    return chromosome17.map((segment) => {
      const start = cursor;
      cursor += segment.length + gap;

      return {
        segment,
        start,
      };
    });
  }, []);

  const totalLength =
    segmentsWithOffsets[segmentsWithOffsets.length - 1].start +
    chromosome17[chromosome17.length - 1].length;

  return (
    <div className="relative h-full rounded-3xl overflow-hidden border border-border bg-black">
      <iframe
        title="Chromosome X"
        frameBorder="0"
        allowFullScreen
        allow="autoplay; fullscreen; xr-spatial-tracking"
        src="https://sketchfab.com/models/4ab2fe1dfcba469097e2d0fe4a0f942b/embed"
        className="w-full h-full"
      />

      <div className="absolute inset-0 pointer-events-none">
        {segmentsWithOffsets.map(({ segment, start }) => {
          const top = (start / totalLength) * 100;
          const height = (segment.length / totalLength) * 100;

          return (
            <button
              key={segment.id}
              aria-label={segment.label}
              style={{
                top: `${top}%`,
                height: `${height}%`,
              }}
              className="absolute left-5 w-[30%] bg-primary/5 hover:bg-primary/15 rounded-full transition-colors pointer-events-auto"
              onMouseEnter={() => onHover(segment)}
              onMouseLeave={() => onHover(null)}
            />
          );
        })}
      </div>
    </div>
  );
};

export default ChromosomeEmbedViewer;




