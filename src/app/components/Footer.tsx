import { Link } from "react-router";
import { GlassWater, Instagram, Twitter, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-amber-900/30 pt-16 pb-8 text-zinc-400">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <GlassWater className="w-6 h-6 text-amber-500" />
              <span className="font-serif text-xl font-bold tracking-wider text-amber-50">O ALAMBIQUE</span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Seu guia definitivo no apaixonante mundo do whiskey. Descubra, deguste e aproveite a melhor seleção e cultura do destilado.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-amber-500 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-amber-500 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-amber-500 transition-colors"><Facebook className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-amber-50 font-semibold mb-4">Categorias</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/category/resenhas" className="hover:text-amber-500 transition-colors">Resenhas</Link></li>
              <li><Link to="/category/guias" className="hover:text-amber-500 transition-colors">Guias</Link></li>
              <li><Link to="/category/coquetelaria" className="hover:text-amber-500 transition-colors">Coquetelaria</Link></li>
              <li><Link to="/category/educacao" className="hover:text-amber-500 transition-colors">Educação</Link></li>
              <li><Link to="/category/cultura" className="hover:text-amber-500 transition-colors">Cultura</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-amber-50 font-semibold mb-4">A Revista</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-amber-500 transition-colors">Sobre Nós</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Nossa Equipe</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Contato</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Política de Privacidade</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-amber-50 font-semibold mb-4">Newsletter</h4>
            <p className="text-sm mb-4">Inscreva-se para receber nossas últimas resenhas e guias diretamente no seu e-mail.</p>
            <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Seu e-mail" 
                className="bg-zinc-900 border border-zinc-800 text-amber-50 px-4 py-2 text-sm focus:outline-none focus:border-amber-500 transition-colors"
              />
              <button className="bg-amber-600 hover:bg-amber-500 text-zinc-950 font-semibold px-4 py-2 text-sm transition-colors">
                Inscrever-se
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-zinc-500">
          <p>&copy; 2026 O Alambique. Todos os direitos reservados.</p>
          <p className="mt-2 md:mt-0">Feito para amantes de whiskey.</p>
        </div>
      </div>
    </footer>
  );
}