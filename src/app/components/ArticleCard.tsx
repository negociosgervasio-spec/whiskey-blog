import { Link } from "react-router";
import type { BlogPost } from "../data/mockPosts";

interface ArticleCardProps {
  post: BlogPost;
  featured?: boolean;
}

export function ArticleCard({ post, featured = false }: ArticleCardProps) {
  if (featured) {
    return (
      <article className="group relative overflow-hidden rounded-xl bg-zinc-900 border border-zinc-800/50 flex flex-col md:flex-row shadow-2xl">
        <div className="md:w-3/5 overflow-hidden">
          <img 
            src={post.imageUrl} 
            alt={post.title} 
            className="w-full h-full object-cover min-h-[300px] md:min-h-[400px] group-hover:scale-105 transition-transform duration-700"
          />
        </div>
        <div className="md:w-2/5 p-6 md:p-10 flex flex-col justify-center">
          <div className="flex items-center gap-3 text-xs uppercase tracking-wider font-semibold mb-4 text-amber-500">
            <span>{post.category}</span>
            <span className="w-1 h-1 rounded-full bg-amber-500/50"></span>
            <span className="text-zinc-400">{post.readTime}</span>
          </div>
          <Link to={`/post/${post.id}`}>
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-amber-50 mb-4 group-hover:text-amber-400 transition-colors line-clamp-3">
              {post.title}
            </h2>
          </Link>
          <p className="text-zinc-400 mb-6 line-clamp-3 md:line-clamp-4 text-sm md:text-base leading-relaxed">
            {post.excerpt}
          </p>
          <div className="flex items-center justify-between mt-auto pt-6 border-t border-zinc-800">
            <span className="text-sm font-medium text-zinc-300">{post.author}</span>
            <span className="text-sm text-zinc-500">{post.date}</span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col h-full bg-zinc-900/50 rounded-xl overflow-hidden border border-zinc-800/50 hover:border-amber-900/50 transition-colors">
      <Link to={`/post/${post.id}`} className="block overflow-hidden h-48 sm:h-56">
        <img 
          src={post.imageUrl} 
          alt={post.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </Link>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold mb-3 text-amber-500">
          <span>{post.category}</span>
          <span className="w-1 h-1 rounded-full bg-amber-500/50"></span>
          <span className="text-zinc-400">{post.readTime}</span>
        </div>
        <Link to={`/post/${post.id}`} className="block mb-3">
          <h3 className="text-xl font-serif font-bold text-amber-50 group-hover:text-amber-400 transition-colors line-clamp-2">
            {post.title}
          </h3>
        </Link>
        <p className="text-zinc-400 text-sm mb-6 line-clamp-3 flex-grow">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-zinc-800/50 text-xs">
          <span className="font-medium text-zinc-300">{post.author}</span>
          <span className="text-zinc-500">{post.date}</span>
        </div>
      </div>
    </article>
  );
}