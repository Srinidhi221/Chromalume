import { Link, useLocation } from "react-router-dom";
import { Dna, Home, Activity, Book, AlertCircle, Gamepad2 } from "lucide-react";
import { cn } from "@/lib/utils";

const Navigation = () => {
  const location = useLocation();
  
  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/dna-structure", label: "DNA Structure", icon: Dna },
    { path: "/chromosomes", label: "Chromosomes", icon: Activity },
    { path: "/processes", label: "Processes", icon: Book },
    { path: "/diseases", label: "Diseases", icon: AlertCircle },
    { path: "/game", label: "DNA Game", icon: Gamepad2 },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold">
            <span className="text-primary">Chroma</span>
            <span className="text-accent">lume</span>
          </Link>
          
          <div className="flex gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300",
                    "hover:bg-primary/10 hover:text-primary",
                    isActive && "bg-primary/20 text-primary border border-primary"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
