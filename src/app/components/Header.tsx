import { Link } from "react-router";
import { Menu, Search, GlassWater } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-amber-900/30 bg-zinc-950/80 backdrop-blur supports-[backdrop-filter]:bg-zinc-950/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2 group">
            <GlassWater className="w-6 h-6 text-amber-500 group-hover:text-amber-400 transition-colors" />
            <span className="font-serif text-xl font-bold tracking-wider text-amber-50">O ALAMBIQUE</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link to="/" className="text-zinc-400 hover:text-amber-500 transition-colors">Início</Link>
            <Link to="/category/resenhas" className="text-zinc-400 hover:text-amber-500 transition-colors">Resenhas</Link>
            <Link to="/category/guias" className="text-zinc-400 hover:text-amber-500 transition-colors">Guias</Link>
            <Link to="/category/coquetelaria" className="text-zinc-400 hover:text-amber-500 transition-colors">Coquetelaria</Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/search" className="p-2 text-zinc-400 hover:text-amber-500 transition-colors" aria-label="Buscar">
            <Search className="w-5 h-5" />
          </Link>
          <button className="md:hidden p-2 text-zinc-400 hover:text-amber-500 transition-colors" aria-label="Menu">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}