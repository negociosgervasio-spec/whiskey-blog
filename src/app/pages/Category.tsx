import { useParams, Navigate } from "react-router";
import { MOCK_POSTS } from "../data/mockPosts";
import { ArticleCard } from "../components/ArticleCard";

export function Category() {
  const { slug } = useParams();
  
  const categoryMap: Record<string, string> = {
    'resenhas': 'Resenhas',
    'guias': 'Guias',
    'coquetelaria': 'Coquetelaria',
    'educacao': 'Educação',
    'cultura': 'Cultura'
  };

  const categoryName = slug ? categoryMap[slug] : undefined;

  if (!categoryName) {
    return <Navigate to="/" replace />;
  }

  const categoryPosts = MOCK_POSTS.filter(post => post.category === categoryName);

  return (
    <div className="pb-16 pt-12">
      <div className="container mx-auto px-4">
        <div className="mb-12 border-b border-amber-900/20 pb-8">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-amber-50 mb-4 capitalize">
            {categoryName}
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl">
            Explore todos os nossos artigos e novidades sobre {categoryName.toLowerCase()}.
          </p>
        </div>

        {categoryPosts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {categoryPosts.map((post) => (
              <ArticleCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-zinc-500 bg-zinc-900/20 rounded-xl border border-zinc-800/30">
            <p className="text-xl mb-2">Nenhum artigo encontrado</p>
            <p className="text-sm">Em breve publicaremos mais conteúdo nesta categoria.</p>
          </div>
        )}
      </div>
    </div>
  );
}