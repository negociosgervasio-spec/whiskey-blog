import { useState } from "react";
import { useSearchParams } from "react-router";
import { Search as SearchIcon } from "lucide-react";
import { MOCK_POSTS } from "../data/mockPosts";
import { ArticleCard } from "../components/ArticleCard";

export function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [inputValue, setInputValue] = useState(query);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setSearchParams({ q: inputValue.trim() });
    } else {
      setSearchParams({});
    }
  };

  const searchResults = query
    ? MOCK_POSTS.filter((post) => {
        const lowerQuery = query.toLowerCase();
        return (
          post.title.toLowerCase().includes(lowerQuery) ||
          post.excerpt.toLowerCase().includes(lowerQuery) ||
          post.content.toLowerCase().includes(lowerQuery) ||
          post.category.toLowerCase().includes(lowerQuery)
        );
      })
    : [];

  return (
    <div className="pb-16 pt-12 min-h-[60vh]">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-amber-50 mb-8">
            Busca
          </h1>
          
          <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto group">
            <div className="absolute inset-0 bg-amber-500/20 rounded-full blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
            <div className="relative flex items-center">
              <SearchIcon className="absolute left-6 w-6 h-6 text-zinc-500" />
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Buscar artigos, resenhas, guias..."
                className="w-full bg-zinc-900 border border-zinc-800 text-amber-50 pl-16 pr-32 py-4 rounded-full text-lg focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all placeholder:text-zinc-600 shadow-inner"
              />
              <button
                type="submit"
                className="absolute right-2 top-2 bottom-2 bg-amber-600 hover:bg-amber-500 text-zinc-950 font-semibold px-8 rounded-full transition-colors flex items-center"
              >
                Buscar
              </button>
            </div>
          </form>
        </div>

        {query && (
          <div className="mb-8 border-b border-zinc-800 pb-6">
            <h2 className="text-2xl text-zinc-300">
              Resultados para: <span className="text-amber-500 font-medium font-serif italic">"{query}"</span>
            </h2>
            <p className="text-sm text-zinc-500 mt-2">
              Foram encontrados {searchResults.length} artigo{searchResults.length !== 1 ? 's' : ''}
            </p>
          </div>
        )}

        {query && searchResults.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {searchResults.map((post) => (
              <ArticleCard key={post.id} post={post} />
            ))}
          </div>
        )}

        {query && searchResults.length === 0 && (
          <div className="text-center py-20 bg-zinc-900/30 rounded-2xl border border-zinc-800/50">
            <SearchIcon className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
            <p className="text-zinc-400 text-xl mb-2 font-serif">Não encontramos nada que corresponda à sua busca.</p>
            <p className="text-zinc-600">Tente outras palavras-chave ou confira nossas categorias.</p>
          </div>
        )}
        
        {!query && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 text-center max-w-3xl mx-auto">
            {['Bourbon', 'Single Malt', 'Coquetéis', 'Japão'].map(term => (
              <button 
                key={term}
                onClick={() => {
                  setInputValue(term);
                  setSearchParams({ q: term });
                }}
                className="px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-amber-500 hover:border-amber-900 hover:bg-zinc-800 transition-all text-sm font-medium"
              >
                {term}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}