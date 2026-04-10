import { useParams, Navigate, Link } from "react-router";
import { MOCK_POSTS } from "../data/mockPosts";
import { ArrowLeft, Share2, Bookmark, Clock, Calendar } from "lucide-react";

export function Post() {
  const { id } = useParams();
  const post = MOCK_POSTS.find(p => p.id === id);

  if (!post) {
    return <Navigate to="/" replace />;
  }

  // Format the content to have paragraphs
  const paragraphs = post.content.split('\n\n');

  return (
    <article className="pb-24">
      {/* Hero Header */}
      <header className="relative pt-24 pb-32 mb-12 border-b border-zinc-800">
        <div className="absolute inset-0 z-0">
          <img 
            src={post.imageUrl} 
            alt={post.title} 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-zinc-950/40"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 max-w-4xl">
          <Link to="/" className="inline-flex items-center gap-2 text-amber-500 hover:text-amber-400 mb-8 transition-colors text-sm font-semibold uppercase tracking-wider">
            <ArrowLeft className="w-4 h-4" /> Voltar ao início
          </Link>
          
          <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-wider text-amber-500 mb-4">
            <span className="bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">{post.category}</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-serif font-bold text-amber-50 mb-6 leading-tight">
            {post.title}
          </h1>

          <p className="text-xl text-zinc-300 mb-8 leading-relaxed max-w-3xl">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-400">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center font-bold text-amber-50">
                {post.author.charAt(0)}
              </div>
              <span className="font-medium text-zinc-200">{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{post.readTime} de leitura</span>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 max-w-3xl relative">
        <div className="absolute left-0 top-0 -ml-16 hidden lg:flex flex-col gap-4 text-zinc-500">
          <button className="p-3 bg-zinc-900 border border-zinc-800 rounded-full hover:text-amber-500 hover:border-amber-500/50 transition-colors" title="Compartilhar">
            <Share2 className="w-5 h-5" />
          </button>
          <button className="p-3 bg-zinc-900 border border-zinc-800 rounded-full hover:text-amber-500 hover:border-amber-500/50 transition-colors" title="Salvar">
            <Bookmark className="w-5 h-5" />
          </button>
        </div>

        <div className="prose prose-invert prose-amber max-w-none">
          {paragraphs.map((paragraph, index) => (
            <p key={index} className="text-lg text-zinc-300 leading-loose mb-8 font-sans">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-zinc-800 flex items-center justify-between">
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-zinc-900 text-zinc-400 text-xs rounded-full border border-zinc-800">Whiskey</span>
            <span className="px-3 py-1 bg-zinc-900 text-zinc-400 text-xs rounded-full border border-zinc-800">{post.category}</span>
          </div>
          
          <div className="flex lg:hidden gap-4">
            <button className="text-zinc-400 hover:text-amber-500 transition-colors"><Share2 className="w-5 h-5" /></button>
            <button className="text-zinc-400 hover:text-amber-500 transition-colors"><Bookmark className="w-5 h-5" /></button>
          </div>
        </div>
      </div>
    </article>
  );
}