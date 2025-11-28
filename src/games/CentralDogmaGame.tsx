import { useState, useEffect } from 'react';
import { Home, Dna, RefreshCw, CheckCircle, XCircle, ArrowRight, ArrowDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

type Process = 'transcription' | 'translation';
type Nucleotide = 'A' | 'U' | 'G' | 'C';
type AminoAcid = string;

const DNA_TO_RNA: Record<string, Nucleotide> = { A: 'U', T: 'A', G: 'C', C: 'G' };
const CODON_TABLE: Record<string, string> = {
  'UUU': 'Phe', 'UUC': 'Phe', 'UUA': 'Leu', 'UUG': 'Leu',
  'CUU': 'Leu', 'CUC': 'Leu', 'CUA': 'Leu', 'CUG': 'Leu',
  'AUU': 'Ile', 'AUC': 'Ile', 'AUA': 'Ile', 'AUG': 'Met',
  'GUU': 'Val', 'GUC': 'Val', 'GUA': 'Val', 'GUG': 'Val',
  'UCU': 'Ser', 'UCC': 'Ser', 'UCA': 'Ser', 'UCG': 'Ser',
  'CCU': 'Pro', 'CCC': 'Pro', 'CCA': 'Pro', 'CCG': 'Pro',
  'ACU': 'Thr', 'ACC': 'Thr', 'ACA': 'Thr', 'ACG': 'Thr',
  'GCU': 'Ala', 'GCC': 'Ala', 'GCA': 'Ala', 'GCG': 'Ala',
  'UAU': 'Tyr', 'UAC': 'Tyr', 'UAA': 'STOP', 'UAG': 'STOP',
  'CAU': 'His', 'CAC': 'His', 'CAA': 'Gln', 'CAG': 'Gln',
  'AAU': 'Asn', 'AAC': 'Asn', 'AAA': 'Lys', 'AAG': 'Lys',
  'GAU': 'Asp', 'GAC': 'Asp', 'GAA': 'Glu', 'GAG': 'Glu',
  'UGU': 'Cys', 'UGC': 'Cys', 'UGA': 'STOP', 'UGG': 'Trp',
  'CGU': 'Arg', 'CGC': 'Arg', 'CGA': 'Arg', 'CGG': 'Arg',
  'AGU': 'Ser', 'AGC': 'Ser', 'AGA': 'Arg', 'AGG': 'Arg',
  'GGU': 'Gly', 'GGC': 'Gly', 'GGA': 'Gly', 'GGG': 'Gly'
};

interface CentralDogmaGameProps {
  onExit: () => void;
}

export const CentralDogmaGame = ({ onExit }: CentralDogmaGameProps) => {
  const [dnaStrand, setDnaStrand] = useState<string>('');
  const [rnaStrand, setRnaStrand] = useState<string>('');
  const [protein, setProtein] = useState<string>('');
  const [currentProcess, setCurrentProcess] = useState<Process>('transcription');
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [feedback, setFeedback] = useState<{message: string; isCorrect: boolean} | null>(null);
  const [showHelp, setShowHelp] = useState(true);

  // Generate a random DNA sequence
  const generateDNA = (length: number) => {
    const bases = ['A', 'T', 'G', 'C'];
    let dna = '';
    for (let i = 0; i < length; i++) {
      dna += bases[Math.floor(Math.random() * 4)];
    }
    return dna;
  };

  // Initialize game
  useEffect(() => {
    startNewRound();
  }, [level]);

  const startNewRound = () => {
    const dna = generateDNA(level * 6);
    setDnaStrand(dna);
    setRnaStrand('');
    setProtein('');
    setFeedback(null);
    setShowHelp(true);
  };

  const transcribeDNA = () => {
    const rna = dnaStrand.split('').map(base => DNA_TO_RNA[base] || '').join('');
    setRnaStrand(rna);
    setCurrentProcess('translation');
    setScore(score + 10);
    setFeedback({ message: 'Great! Now translate the RNA to protein.', isCorrect: true });
  };

  const translateRNA = () => {
    let proteinStr = '';
    for (let i = 0; i < rnaStrand.length; i += 3) {
      const codon = rnaStrand.substring(i, i + 3);
      if (codon.length === 3) {
        proteinStr += CODON_TABLE[codon] || '?';
        if (i + 3 < rnaStrand.length) proteinStr += '-';
      }
    }
    setProtein(proteinStr);
    
    // Check if translation is correct
    const expectedProtein = getExpectedProtein(rnaStrand);
    const isCorrect = proteinStr === expectedProtein;
    
    setFeedback({
      message: isCorrect 
        ? 'Correct! Well done!' 
        : `Almost! The correct protein is: ${expectedProtein}`,
      isCorrect
    });
    
    if (isCorrect) {
      setScore(score + 20);
      setTimeout(() => {
        if (level < 5) {
          setLevel(level + 1);
        } else {
          setFeedback({
            message: 'Congratulations! You completed all levels!',
            isCorrect: true
          });
        }
      }, 2000);
    }
  };

  const getExpectedProtein = (rna: string): string => {
    let proteinStr = '';
    for (let i = 0; i < rna.length; i += 3) {
      const codon = rna.substring(i, i + 3);
      if (codon.length === 3) {
        proteinStr += CODON_TABLE[codon] || '?';
        if (i + 3 < rna.length) proteinStr += '-';
      }
    }
    return proteinStr;
  };

  const getNucleotideColor = (nucleotide: string) => {
    switch(nucleotide) {
      case 'A': return 'bg-red-500';
      case 'U': return 'bg-blue-500';
      case 'T': return 'bg-blue-600';
      case 'G': return 'bg-green-500';
      case 'C': return 'bg-yellow-500';
      default: return 'bg-gray-300';
    }
  };

  return (
    <div className="w-full h-full flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Central Dogma Game</h1>
          <p className="text-muted-foreground">Transcribe DNA to RNA and translate to Protein</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-background/80 px-4 py-2 rounded-lg border">
            <span className="font-medium">Level:</span>
            <span className="font-bold">{level}/5</span>
          </div>
          <div className="flex items-center gap-2 bg-background/80 px-4 py-2 rounded-lg border">
            <span className="font-medium">Score:</span>
            <span className="font-bold">{score}</span>
          </div>
          <Button variant="outline" onClick={onExit} size="sm">
            <Home className="w-4 h-4 mr-2" />
            Exit Game
          </Button>
        </div>
      </div>

      {/* Game Area */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Panel - Instructions */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>How to Play</CardTitle>
            <CardDescription>
              Follow the central dogma of molecular biology to convert DNA to RNA to Protein.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="instructions" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="instructions">Instructions</TabsTrigger>
                <TabsTrigger value="help">Help</TabsTrigger>
              </TabsList>
              <TabsContent value="instructions" className="space-y-4 pt-4">
                <div className="space-y-2">
                  <h3 className="font-medium">1. Transcription</h3>
                  <p className="text-sm text-muted-foreground">
                    Convert the DNA sequence to RNA by replacing T with U.
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-medium">2. Translation</h3>
                  <p className="text-sm text-muted-foreground">
                    Convert the RNA sequence to a protein using the codon table.
                  </p>
                </div>
                <Button 
                  onClick={startNewRound}
                  variant="outline"
                  className="w-full mt-4"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  New Round
                </Button>
              </TabsContent>
              <TabsContent value="help" className="pt-4">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">DNA to RNA</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>A → U</li>
                      <li>T → A</li>
                      <li>G → C</li>
                      <li>C → G</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">RNA to Protein</h4>
                    <p className="text-sm text-muted-foreground">
                      Read the RNA sequence in groups of 3 nucleotides (codons) and use the codon table to find the corresponding amino acid.
                    </p>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Right Panel - Game */}
        <div className="lg:col-span-2 space-y-6">
          {/* DNA Strand */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Dna className="w-5 h-5 text-blue-600" />
                DNA Template Strand
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 p-4 bg-muted/50 rounded-lg">
                {dnaStrand.split('').map((nuc, i) => (
                  <div 
                    key={`dna-${i}`} 
                    className={`w-10 h-10 flex items-center justify-center rounded-md ${getNucleotideColor(nuc)} text-white font-mono font-bold`}
                  >
                    {nuc}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Transcription Arrow */}
          <div className="flex justify-center my-2">
            <div className="flex flex-col items-center">
              <Button 
                onClick={transcribeDNA}
                disabled={currentProcess !== 'transcription'}
                variant="outline"
                className="w-48"
              >
                Transcribe
                <ArrowDown className="w-4 h-4 ml-2" />
              </Button>
              <p className="text-xs text-muted-foreground mt-2">DNA → RNA</p>
            </div>
          </div>

          {/* RNA Strand */}
          <Card className={currentProcess === 'transcription' ? 'ring-2 ring-primary' : ''}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Dna className="w-5 h-5 text-green-600" />
                RNA Strand (mRNA)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 p-4 bg-muted/50 rounded-lg min-h-16">
                {rnaStrand ? (
                  rnaStrand.split('').map((nuc, i) => (
                    <div 
                      key={`rna-${i}`} 
                      className={`w-10 h-10 flex items-center justify-center rounded-md ${getNucleotideColor(nuc)} text-white font-mono font-bold`}
                    >
                      {nuc}
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground">Transcribe the DNA to see the RNA sequence</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Translation Arrow */}
          <div className="flex justify-center my-2">
            <div className="flex flex-col items-center">
              <Button 
                onClick={translateRNA}
                disabled={currentProcess !== 'translation' || !rnaStrand}
                variant="outline"
                className="w-48"
              >
                Translate
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <p className="text-xs text-muted-foreground mt-2">RNA → Protein</p>
            </div>
          </div>

          {/* Protein */}
          <Card className={currentProcess === 'translation' ? 'ring-2 ring-primary' : ''}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Dna className="w-5 h-5 text-purple-600" />
                Protein Chain
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="p-4 bg-muted/50 rounded-lg min-h-16">
                {protein ? (
                  <div className="flex flex-wrap gap-2">
                    {protein.split('-').map((aa, i) => (
                      <div 
                        key={`aa-${i}`} 
                        className="px-3 py-2 bg-primary/10 text-primary rounded-md font-mono font-bold"
                      >
                        {aa}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">
                    {currentProcess === 'translation' 
                      ? 'Translate the RNA to see the protein sequence' 
                      : 'Complete transcription first'}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Feedback */}
          {feedback && (
            <div className={`p-4 rounded-lg ${feedback.isCorrect ? 'bg-green-500/10 text-green-600' : 'bg-red-500/10 text-red-600'}`}>
              <div className="flex items-center gap-2">
                {feedback.isCorrect ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  <XCircle className="w-5 h-5" />
                )}
                <p>{feedback.message}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CentralDogmaGame;
