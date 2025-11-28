import { useState } from 'react';
import { Dna, DnaOff, UserSearch } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DNASequenceGame } from '@/games/DNASequenceGame';
import { CentralDogmaGame } from '@/games/CentralDogmaGame';
import { GeneticDetectiveGame } from '@/games/GeneticDetectiveGame';
import Navigation from '@/components/Navigation';

// Background pattern component
const BioBackground = () => (
  <div className="absolute inset-0 -z-10 overflow-hidden opacity-20">
    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPgo8ZGVmcz4KICA8cGF0dGVybiBpZD0icGF0dGVybiIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiB2aWV3Qm94PSIwIDAgNDAgNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHBhdHRlcm5UcmFuc2Zvcm09InJvdGF0ZSgzNSkiPgoJPHBhdGggZD0iTTAgMEg0MFY0MEgwWiIgZmlsbD0ibm9uZSIvPgoJPHBhdGggZD0iTTExIDI2VjE0TDIxIDR2MTJsMTAgMTB2MTJMMjEgMzZ2LTEyTDEwIDI2eiIgZmlsbD0iIzAwN2JmZiIgZmlsbC1vcGFjaXR5PSIwLjEiLz4KICA8L3BhdHRlcm4+CjwvZGVmcz4KPHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNwYXR0ZXJuKSIvPgo8L3N2Zz4=')]"></div>
  </div>
);

type GameType = 'menu' | 'dna' | 'central-dogma' | 'genetic-detective';

const GamePage = () => {
  const [currentGame, setCurrentGame] = useState<GameType>('menu');
  const [isMuted, setIsMuted] = useState(false);

  const handleExitGame = () => {
    setCurrentGame('menu');
  };

  const renderGame = () => {
    switch (currentGame) {
      case 'dna':
        return <DNASequenceGame onExit={() => setCurrentGame(null)} />;
      case 'central-dogma':
        return <CentralDogmaGame onExit={() => setCurrentGame(null)} />;
      case 'genetic-detective':
        return <GeneticDetectiveGame onExit={() => setCurrentGame(null)} />;
      default:
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h1 className="text-4xl font-bold mb-2">GeneXis</h1>
              <p className="text-muted-foreground italic">"Command the power of DNA, engineer powerful mutations, and battle for dominance in a universe driven by evolution."</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <GameCard 
                title="Base Pair Quest"
                description="Learn about DNA structure and base pairing through interactive base pairing"
                icon={<Dna className="w-8 h-8 text-blue-500" />}
                onClick={() => setCurrentGame('dna')}
              />
              <GameCard 
                title="Gene to Protein"
                description="Master transcription and translation in this protein synthesis challenge"
                icon={<DnaOff className="w-8 h-8 text-green-500" />}
                onClick={() => setCurrentGame('central-dogma')}
              />
              <GameCard 
                title="The Chromosome Case"
                description="Solve genetic mysteries by analyzing DNA evidence and witness statements"
                icon={<UserSearch className="w-8 h-8 text-purple-500" />}
                onClick={() => setCurrentGame('genetic-detective')}
              />
            </div>

            <div className="text-center text-sm text-muted-foreground pt-4">
              <p>Earn points, complete challenges, and become a genetics expert!</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen relative">
      <BioBackground />
      <Navigation />
      <div className="container mx-auto pt-24 px-4">
        <div className="max-w-6xl mx-auto">
          {currentGame !== 'menu' && (
            <Button 
              variant="outline" 
              onClick={() => setCurrentGame('menu')}
              className="mb-6"
            >
              ← Back to Games
            </Button>
          )}
          
          <div className="bg-background/80 backdrop-blur-sm rounded-xl border p-6 min-h-[600px] flex flex-col">
            {renderGame()}
          </div>
        </div>
      </div>
    </div>
  );
};

// Game card component
const GameCard = ({ 
  title, 
  description, 
  icon, 
  onClick 
}: { 
  title: string; 
  description: string; 
  icon: React.ReactNode; 
  onClick: () => void;
}) => (
  <Card 
    className="cursor-pointer transition-all hover:shadow-lg hover:border-primary/50 h-full flex flex-col"
    onClick={onClick}
  >
    <CardHeader>
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10">
          {icon}
        </div>
        <CardTitle className="text-xl">{title}</CardTitle>
      </div>
      <CardDescription>{description}</CardDescription>
    </CardHeader>
    <CardContent className="mt-auto">
      <Button className="w-full">Play Now</Button>
    </CardContent>
  </Card>
);

export default GamePage;
