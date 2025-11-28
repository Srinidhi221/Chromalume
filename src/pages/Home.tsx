
// import { Link } from "react-router-dom";
// import { Dna, Activity, Book, AlertCircle, ArrowRight } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import Navigation from "@/components/Navigation";

// const Home = () => {
//   return (
//     <div className="min-h-screen bg-background text-foreground">
//       <Navigation />
      
//       <main className="container mx-auto px-6 pt-24 pb-12">
//         <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
//           {/* Left Content */}
//           <div className="space-y-8">
//             <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/30">
//               Interactive 3D Learning
//             </div>
            
//             <h1 className="text-6xl font-bold leading-tight">
//               <span className="text-primary">Explore</span>
//               <br />
//               <span className="text-secondary">Life at</span>
//               <br />
//               <span className="text-accent">Molecular</span>
//               <br />
//               <span className="text-primary">Scale</span>
//             </h1>
            
//             <p className="text-xl text-muted-foreground max-w-xl">
//               Dive into an immersive 3D experience of DNA, chromosomes, and cellular processes. 
//               Navigate through the building blocks of life with stunning visualizations.
//             </p>
            
//             <div className="flex gap-4">
//               <Button 
//                 size="lg" 
//                 className="bg-primary text-primary-foreground hover:bg-primary/90"
//                 asChild
//               >
//                 <Link to="/processes">
//                   Start Exploring
//                   <ArrowRight className="ml-2 w-5 h-5" />
//                 </Link>
//               </Button>
//               <Button 
//                 size="lg" 
//                 variant="outline" 
//                 className="border-primary text-primary hover:bg-primary/10"
//                 asChild
//               >
//                 <Link to="/processes">
//                   View Processes
//                 </Link>
//               </Button>
//             </div>
//           </div>

//           {/* Right Content - 3D Model Placeholder */}
//           <div className="relative h-[600px] flex items-center justify-center">
//             <div className="w-full h-full rounded-3xl overflow-hidden">
//               <iframe
//                 title="DNA"
//                 frameBorder="0"
//                 allowFullScreen
//                 allow="autoplay; fullscreen; xr-spatial-tracking"
//                 src="https://sketchfab.com/models/27714f2b8e2a42f0aedb30f92bdd9c73/embed"
//                 className="w-full h-full"
//               />
//             </div>
//           </div>
//         </div>

//         {/* Section Cards */}
//         <div className="mt-24 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//           <Link to="/dna-structure" className="group">
//             <div className="p-6 bg-card rounded-2xl border border-border hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
//               <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
//                 <Dna className="w-6 h-6 text-primary" />
//               </div>
//               <h3 className="text-xl font-bold mb-2 text-primary">DNA Structure</h3>
//               <p className="text-muted-foreground">Explore base pairs, double helix, and molecular composition</p>
//             </div>
//           </Link>

//           <Link to="/chromosomes" className="group">
//             <div className="p-6 bg-card rounded-2xl border border-border hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/20">
//               <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
//                 <Activity className="w-6 h-6 text-accent" />
//               </div>
//               <h3 className="text-xl font-bold mb-2 text-accent">Chromosomes</h3>
//               <p className="text-muted-foreground">Navigate from chromatids to nucleotides in 3D space</p>
//             </div>
//           </Link>

//           <Link to="/processes" className="group">
//             <div className="p-6 bg-card rounded-2xl border border-border hover:border-secondary transition-all duration-300 hover:shadow-lg hover:shadow-secondary/20">
//               <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
//                 <Book className="w-6 h-6 text-secondary" />
//               </div>
//               <h3 className="text-xl font-bold mb-2 text-secondary">Biological Processes</h3>
//               <p className="text-muted-foreground">Visualize replication, transcription, and translation</p>
//             </div>
//           </Link>

//           <Link to="/diseases" className="group">
//             <div className="p-6 bg-card rounded-2xl border border-border hover:border-destructive transition-all duration-300 hover:shadow-lg hover:shadow-destructive/20">
//               <div className="w-12 h-12 bg-destructive/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
//                 <AlertCircle className="w-6 h-6 text-destructive" />
//               </div>
//               <h3 className="text-xl font-bold mb-2 text-destructive">Genetic Diseases</h3>
//               <p className="text-muted-foreground">Understand mutations and inheritance patterns</p>
//             </div>
//           </Link>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Home;

import { Link } from "react-router-dom";
import { Dna, Activity, Book, AlertCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useState } from "react";

const Home = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center mb-4">
              Welcome to Chromalume! 🧬
            </DialogTitle>
            <DialogDescription className="space-y-4 text-left text-base">
              <p>Embark on an exciting journey through the fascinating world of molecular biology with our interactive 3D learning platform.</p>
              
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground">What you can explore:</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li><span className="font-medium">DNA Structure:</span> Explore the double helix and its components in 3D</li>
                  <li><span className="font-medium">Chromosomes:</span> Discover how DNA is packaged in our cells</li>
                  <li><span className="font-medium">Cellular Processes:</span> Visualize transcription, translation, and more</li>
                  <li><span className="font-medium">Genetic Diseases:</span> Understand the molecular basis of various conditions</li>
                  <li><span className="font-medium">Interactive Games:</span> Learn through engaging, educational games</li>
                </ul>
              </div>

              <p className="pt-2">Use the navigation menu to explore different sections. The 3D models are interactive - you can rotate, zoom, and click on components to learn more.</p>
              
              <div className="pt-2 text-center text-foreground font-medium">
                Happy exploring! 🚀
              </div>
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center mt-6">
            <Button 
              onClick={() => setIsDialogOpen(false)}
              className="px-8"
            >
              Let's Go!
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <main className="container mx-auto px-6 pt-24 pb-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          <div className="space-y-8">
            <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/30">
              Interactive 3D Learning
            </div>
            
            <h1 className="text-6xl font-bold leading-tight">
              <span className="text-primary">Explore</span>
              <br />
              <span className="text-secondary">Life at</span>
              <br />
              <span className="text-accent">Molecular</span>
              <br />
              <span className="text-primary">Scale</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-xl">
              Dive into an immersive 3D experience of DNA, chromosomes, and cellular processes. 
              Navigate through the building blocks of life with stunning visualizations.
            </p>
            
            <div className="flex gap-4">
              <Button 
                size="lg" 
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => setIsDialogOpen(true)}
              >
                Start Exploring
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-primary text-primary hover:bg-primary/10"
                asChild
              >
                <Link to="/processes">
                  View Processes
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative h-[600px] flex items-center justify-center">
            <div className="w-full h-full rounded-3xl overflow-hidden">
              <iframe
                title="DNA"
                frameBorder="0"
                allowFullScreen
                allow="autoplay; fullscreen; xr-spatial-tracking"
                src="https://sketchfab.com/models/27714f2b8e2a42f0aedb30f92bdd9c73/embed"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>

        <div className="mt-24 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link to="/dna-structure" className="group">
            <div className="p-6 bg-card rounded-2xl border border-border hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Dna className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-primary">DNA Structure</h3>
              <p className="text-muted-foreground">Explore base pairs, double helix, and molecular composition</p>
            </div>
          </Link>

          <Link to="/chromosomes" className="group">
            <div className="p-6 bg-card rounded-2xl border border-border hover:border-accent transition-all duration-300 hover:shadow-lg hover:shadow-accent/20">
              <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Activity className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-accent">Chromosomes</h3>
              <p className="text-muted-foreground">Navigate from chromatids to nucleotides in 3D space</p>
            </div>
          </Link>

          <Link to="/processes" className="group">
            <div className="p-6 bg-card rounded-2xl border border-border hover:border-secondary transition-all duration-300 hover:shadow-lg hover:shadow-secondary/20">
              <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Book className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-secondary">Biological Processes</h3>
              <p className="text-muted-foreground">Visualize replication, transcription, and translation</p>
            </div>
          </Link>

          <Link to="/diseases" className="group">
            <div className="p-6 bg-card rounded-2xl border border-border hover:border-destructive transition-all duration-300 hover:shadow-lg hover:shadow-destructive/20">
              <div className="w-12 h-12 bg-destructive/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <AlertCircle className="w-6 h-6 text-destructive" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-destructive">Genetic Diseases</h3>
              <p className="text-muted-foreground">Understand mutations and inheritance patterns</p>
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default Home;