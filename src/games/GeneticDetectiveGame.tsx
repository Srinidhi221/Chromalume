import { useState } from 'react';
import { Home, Search, HelpCircle, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

interface GeneticDetectiveGameProps {
  onExit: () => void;
}

type Suspect = {
  id: number;
  name: string;
  description: string;
  dna: string;
  isGuilty: boolean;
  alibi: string;
};

type Clue = {
  id: number;
  text: string;
  type: 'hint' | 'evidence' | 'witness';
  found: boolean;
};

export const GeneticDetectiveGame = ({ onExit }: GeneticDetectiveGameProps) => {
  const [currentCase, setCurrentCase] = useState(1);
  const [selectedSuspect, setSelectedSuspect] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [clues, setClues] = useState<Clue[]>([
    { id: 1, text: 'The suspect has a genetic marker for blue eyes', type: 'evidence', found: true },
    { id: 2, text: 'Witness saw someone with a limp', type: 'witness', found: true },
    { id: 3, text: 'The DNA sample shows a rare genetic mutation', type: 'evidence', found: true },
  ]);

  const suspects: Suspect[] = [
    {
      id: 1,
      name: 'Dr. Smith',
      description: 'Geneticist with access to the lab',
      dna: 'ATCGATCGATCG',
      isGuilty: false,
      alibi: 'Was giving a lecture during the time of the incident',
    },
    {
      id: 2,
      name: 'Prof. Johnson',
      description: 'Bioinformatics expert',
      dna: 'GCTAGCTAGCTA',
      isGuilty: true,
      alibi: 'No verifiable alibi',
    },
    {
      id: 3,
      name: 'Ms. Lee',
      description: 'Lab technician',
      dna: 'TAGCTAGCTAGC',
      isGuilty: false,
      alibi: 'Was on vacation',
    },
  ];

  const findClue = () => {
    // All clues are already found in the local state
    // This is a no-op since we're not making API calls
    return;
  };

  const makeAccusation = () => {
    if (selectedSuspect === null) return;
    
    const suspect = suspects.find(s => s.id === selectedSuspect);
    if (!suspect) return;
    
    setShowResult(true);
    
    if (suspect.isGuilty) {
      setScore(score + 100);
    } else {
      setScore(Math.max(0, score - 50));
    }
  };

  const nextCase = () => {
    setCurrentCase(currentCase + 1);
    setSelectedSuspect(null);
    setShowResult(false);
    setClues(clues.map(clue => ({ ...clue, found: false })));
  };

  return (
    <div className="w-full h-full p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Genetic Detective</h1>
          <p className="text-muted-foreground">Case #{currentCase}: The Stolen Sequence</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-background/80 px-4 py-2 rounded-lg border">
            Score: <span className="font-bold">{score}</span>
          </div>
          <Button variant="outline" onClick={onExit} size="sm">
            <Home className="w-4 h-4 mr-2" />
            Exit
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Case Details */}
        <Card>
          <CardHeader>
            <CardTitle>Case Details</CardTitle>
            <CardDescription>A valuable genetic sequence has been stolen from the lab.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h3 className="font-medium mb-2">DNA Evidence:</h3>
                <div className="bg-muted p-3 rounded font-mono text-sm">ATGCGATCGATCGATCGATCG</div>
              </div>
              
              <div>
                <h3 className="font-medium mb-2">Clues:</h3>
                <div className="space-y-2">
                  {clues.map(clue => (
                    <div 
                      key={clue.id} 
                      className={`p-2 rounded ${clue.found ? 'bg-green-50 border border-green-200' : 'bg-muted'}`}
                    >
                      <div className="flex items-start">
                        <span className="inline-block w-2 h-2 rounded-full bg-blue-500 mt-1.5 mr-2"></span>
                        <span className={clue.found ? 'text-foreground' : 'text-muted-foreground'}>
                          {clue.found ? clue.text : '??????????'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <Button 
                  onClick={findClue} 
                  variant="outline" 
                  size="sm" 
                  className="mt-3 w-full"
                  disabled={clues.every(clue => clue.found)}
                >
                  <Search className="w-4 h-4 mr-2" />
                  Find Clue
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Suspects */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Suspects</CardTitle>
              <div className="text-sm text-muted-foreground">
                {clues.filter(c => c.found).length}/{clues.length} clues found
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {suspects.map(suspect => (
                <div 
                  key={suspect.id}
                  onClick={() => !showResult && setSelectedSuspect(suspect.id)}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedSuspect === suspect.id 
                      ? 'border-primary ring-2 ring-primary/20 bg-primary/5' 
                      : 'hover:border-primary/50'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium">{suspect.name}</h3>
                    {selectedSuspect === suspect.id && (
                      <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                        <Check className="w-3 h-3 text-primary-foreground" />
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{suspect.description}</p>
                  <div className="bg-muted p-2 rounded text-xs font-mono mb-3 overflow-x-auto">
                    {suspect.dna}
                  </div>
                  {showResult && selectedSuspect === suspect.id && (
                    <div className={`p-2 rounded text-sm ${
                      suspect.isGuilty 
                        ? 'bg-red-50 text-red-800 border border-red-200' 
                        : 'bg-green-50 text-green-800 border border-green-200'
                    }`}>
                      {suspect.isGuilty 
                        ? 'Guilty! The DNA matches the crime scene evidence.' 
                        : `Innocent. Alibi: ${suspect.alibi}`}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-between items-center">
              <div className="text-sm text-muted-foreground">
                Select a suspect and make your accusation
              </div>
              <div className="space-x-2">
                {showResult ? (
                  <Button onClick={nextCase}>
                    Next Case
                  </Button>
                ) : (
                  <Button 
                    onClick={makeAccusation} 
                    disabled={selectedSuspect === null}
                  >
                    Make Accusation
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default GeneticDetectiveGame;
