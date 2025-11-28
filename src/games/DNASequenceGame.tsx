import { useState, useEffect, useRef } from 'react';
import { Home, Timer, Star, ArrowRight, RotateCcw, Dna } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type Nucleotide = 'A' | 'T' | 'G' | 'C';
type Level = 1 | 2 | 3;

const LEVEL_SIZES = { 1: 6, 2: 10, 3: 15 };
const BASE_PAIRS: Record<Nucleotide, Nucleotide> = { A: 'T', T: 'A', G: 'C', C: 'G' };

interface DNASequenceGameProps {
  onExit: () => void;
}

export const DNASequenceGame = ({ onExit }: DNASequenceGameProps) => {
  const [level, setLevel] = useState<Level>(1);
  const [templateStrand, setTemplateStrand] = useState<Nucleotide[]>([]);
  const [complementaryStrand, setComplementaryStrand] = useState<(Nucleotide | null)[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isPlaying, setIsPlaying] = useState(false);
  const [feedback, setFeedback] = useState<{ index: number; correct: boolean } | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [stars, setStars] = useState(0);
  const timerRef = useRef<number>();

  // Generate a new DNA strand when level changes
  useEffect(() => {
    const size = LEVEL_SIZES[level];
    const nucleotides: Nucleotide[] = ['A', 'T', 'G', 'C'];
    const strand = Array.from({ length: size }, () =>
      nucleotides[Math.floor(Math.random() * nucleotides.length)]
    );
    setTemplateStrand(strand);
    setComplementaryStrand(Array(size).fill(null));
    setShowResult(false);
  }, [level]);

  // Timer logic
  useEffect(() => {
    if (isPlaying && timeLeft > 0) {
      timerRef.current = window.setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0 && isPlaying) {
      endGame();
    }
    return () => clearTimeout(timerRef.current);
  }, [isPlaying, timeLeft]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(60);
    setIsPlaying(true);
    setStars(0);
  };

  const endGame = () => {
    setIsPlaying(false);
    setShowResult(true);
    // Calculate stars based on score
    const newStars = Math.min(3, Math.floor(score / 10) + 1);
    setStars(newStars);
  };

  const handleDrop = (index: number) => {
    if (!isPlaying || complementaryStrand[index] !== null) return;
    
    if (draggedNucleotide) {
      const newStrand = [...complementaryStrand];
      newStrand[index] = draggedNucleotide;
      setComplementaryStrand(newStrand);
      
      // Check if the answer is correct
      const isCorrect = draggedNucleotide === BASE_PAIRS[templateStrand[index]];
      setFeedback({ index, correct: isCorrect });
      
      if (isCorrect) {
        setScore(score + 5);
      } else {
        setScore(Math.max(0, score - 2));
      }
      
      // Clear feedback after a short delay
      setTimeout(() => setFeedback(null), 500);
      
      // Check if all bases are filled
      if (newStrand.every(base => base !== null)) {
        setTimeout(() => {
          if (level < 3) {
            setLevel(level + 1 as Level);
          } else {
            endGame();
          }
        }, 1000);
      }
    }
  };

  const [draggedNucleotide, setDraggedNucleotide] = useState<Nucleotide | null>(null);

  const handleDragStart = (nucleotide: Nucleotide) => {
    setDraggedNucleotide(nucleotide);
  };

  const handleDragEnd = () => {
    setDraggedNucleotide(null);
  };

  const resetLevel = () => {
    setComplementaryStrand(Array(LEVEL_SIZES[level]).fill(null));
  };

  const getNucleotideColor = (nucleotide: Nucleotide) => {
    switch (nucleotide) {
      case 'A': return 'bg-red-500';
      case 'T': return 'bg-blue-500';
      case 'G': return 'bg-green-500';
      case 'C': return 'bg-yellow-500';
      default: return 'bg-gray-300';
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="flex justify-between items-center mb-6">
          <Button variant="outline" onClick={onExit} className="flex items-center gap-2">
            <Home className="w-4 h-4" />
            Back to Menu
          </Button>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-background/80 px-3 py-1 rounded-lg border">
              <Timer className="w-4 h-4 text-primary" />
              <span className="font-mono">{timeLeft}s</span>
            </div>
            <div className="flex items-center gap-2 bg-background/80 px-3 py-1 rounded-lg border">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span>{score}</span>
            </div>
          </div>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Dna className="w-5 h-5 text-primary" />
              Level {level}: Build the Complementary DNA Strand
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!isPlaying ? (
              <div className="flex flex-col items-center py-8">
                <p className="text-lg mb-6">Match each nucleotide with its complementary base pair.</p>
                <Button onClick={startGame} size="lg">
                  Start Game
                </Button>
              </div>
            ) : (
              <div className="space-y-8">
                <div>
                  <h3 className="text-sm font-medium mb-2">Template Strand</h3>
                  <div className="flex flex-wrap gap-2">
                    {templateStrand.map((nucleotide, index) => (
                      <div
                        key={`template-${index}`}
                        className={`w-12 h-12 flex items-center justify-center rounded-lg ${getNucleotideColor(nucleotide)} text-white font-bold`}
                      >
                        {nucleotide}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-center py-2">
                  <ArrowRight className="w-6 h-6 text-muted-foreground transform rotate-90 md:rotate-0" />
                </div>

                <div>
                  <h3 className="text-sm font-medium mb-2">Complementary Strand</h3>
                  <div className="flex flex-wrap gap-2">
                    {templateStrand.map((_, index) => (
                      <div
                        key={`complementary-${index}`}
                        onDrop={() => handleDrop(index)}
                        onDragOver={(e) => e.preventDefault()}
                        className={`w-12 h-12 flex items-center justify-center rounded-lg border-2 border-dashed ${
                          feedback?.index === index
                            ? feedback.correct
                              ? 'border-green-500 bg-green-500/10'
                              : 'border-red-500 bg-red-500/10'
                            : 'border-muted-foreground/30'
                        }`}
                      >
                        {complementaryStrand[index] && (
                          <div
                            className={`w-10 h-10 flex items-center justify-center rounded-md ${getNucleotideColor(complementaryStrand[index] as Nucleotide)} text-white font-bold`}
                          >
                            {complementaryStrand[index]}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4">
                  <h3 className="text-sm font-medium mb-2">Nucleotides</h3>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(BASE_PAIRS).map(([nuc]) => (
                      <div
                        key={`nucleotide-${nuc}`}
                        draggable
                        onDragStart={() => handleDragStart(nuc as Nucleotide)}
                        onDragEnd={handleDragEnd}
                        className={`w-12 h-12 flex items-center justify-center rounded-lg ${getNucleotideColor(nuc as Nucleotide)} text-white font-bold cursor-grab active:cursor-grabbing`}
                      >
                        {nuc}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button variant="outline" onClick={resetLevel} size="sm">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Reset Level
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {showResult && (
          <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50">
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle className="text-center">Game Over!</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                <div className="flex mb-6">
                  {[1, 2, 3].map((i) => (
                    <Star
                      key={i}
                      className={`w-8 h-8 mx-1 ${i <= stars ? 'text-yellow-500 fill-yellow-500' : 'text-muted-foreground'}`}
                    />
                  ))}
                </div>
                <p className="text-lg mb-6">Your score: {score}</p>
                <div className="flex gap-4">
                  <Button variant="outline" onClick={onExit}>
                    Back to Menu
                  </Button>
                  <Button onClick={() => {
                    setLevel(1);
                    setScore(0);
                    setTimeLeft(60);
                    setIsPlaying(true);
                    setShowResult(false);
                  }}>
                    Play Again
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default DNASequenceGame;
