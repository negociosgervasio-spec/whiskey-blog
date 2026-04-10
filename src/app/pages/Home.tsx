import { MOCK_POSTS } from "../data/mockPosts";
import { ArticleCard } from "../components/ArticleCard";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

export function Home() {
  const featuredPost = MOCK_POSTS[0];
  const recentPosts = MOCK_POSTS.slice(1);

  return (
    <div className="pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-amber-900/20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1529060532150-a0c935a6d6e5?q=80&w=2000')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent"></div>
        
        <div className="container mx-auto px-4 pt-24 pb-20 relative z-10 text-center max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-amber-50 mb-6 drop-shadow-lg">
            A Arte do <span className="text-amber-500">Whiskey</span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-300 mb-8 leading-relaxed">
            Explorando notas, histórias e a cultura por trás de cada gota. 
            Da Escócia ao Japão, descubra sua próxima garrafa favorita com a gente.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-amber-50 mb-8 flex items-center gap-4">
            Leitura em Destaque
            <div className="flex-1 h-px bg-amber-900/30"></div>
          </h2>
          <ArticleCard post={featuredPost} featured={true} />
        </div>

        <div>
          <div className="flex items-end justify-between mb-8">
            <h2 className="text-3xl font-serif font-bold text-amber-50 flex items-center gap-4">
              Últimas Publicações
            </h2>
            <Link to="/search" className="hidden sm:flex items-center gap-2 text-amber-500 hover:text-amber-400 transition-colors text-sm font-semibold uppercase tracking-wider">
              Ver todos <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentPosts.map((post) => (
              <ArticleCard key={post.id} post={post} />
            ))}
          </div>
          
          <div className="mt-8 flex justify-center sm:hidden">
            <Link to="/search" className="flex items-center gap-2 text-amber-500 hover:text-amber-400 transition-colors text-sm font-semibold uppercase tracking-wider border border-amber-500/30 px-6 py-3 rounded-full">
              Ver todos os artigos
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}