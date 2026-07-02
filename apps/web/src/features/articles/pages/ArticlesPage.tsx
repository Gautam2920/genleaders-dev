import { articles } from "@/data/articles";
import ArticleCard from "@/shared/ui/ArticleCard";

export default function ArticlesPage() {
    return (
        <main className="bg-slate-50 py-20">
            <div className="mx-auto max-w-7xl px-6">

                <div className="mb-14">
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-700">
                        Articles
                    </p>

                    <h1 className="mt-3 text-5xl font-bold text-[#06154A]">
                        Insights & Stories
                    </h1>

                    <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
                        Explore leadership, innovation, AI, startups and business
                        through carefully curated articles.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                    {articles.map((article) => (
                        <ArticleCard
                            key={article.id}
                            slug={article.slug}
                            title={article.title}
                            excerpt={article.excerpt}
                            image={article.image}
                            category={article.category}
                            author={article.author}
                            publishedAt={article.publishedAt}
                            readTime={article.readTime}
                        />
                    ))}
                </div>

            </div>
        </main>
    );
}