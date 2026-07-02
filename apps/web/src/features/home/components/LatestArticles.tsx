import ArticleCard from "@/shared/ui/ArticleCard";

import image1 from "@/assets/images/featured-1.jpg";
import image2 from "@/assets/images/featured-2.jpg";
import image3 from "@/assets/images/featured-3.jpg";
import image4 from "@/assets/images/featured-4.jpg";
import image5 from "@/assets/images/featured-5.jpg";

const articles = [
    {
        image: image1,
        category: "Leadership",
        title: "Leading High-Performance Teams in a Hybrid World",
        excerpt:
            "The future of leadership is about trust, flexibility and building cultures that thrive anywhere.",
        author: "GenLeaders",
        publishedAt: "June 2026",
        readTime: "5 min read",
    },
    {
        image: image2,
        category: "Artificial Intelligence",
        title: "AI Will Not Replace Leaders—It Will Redefine Them",
        excerpt:
            "The organizations that embrace AI strategically will gain a significant competitive advantage.",
        author: "GenLeaders",
        publishedAt: "June 2026",
        readTime: "7 min read",
    },
    {
        image: image3,
        category: "Innovation",
        title: "Innovation Begins with Better Questions",
        excerpt:
            "Great companies don't chase trends—they ask better questions than everyone else.",
        author: "GenLeaders",
        publishedAt: "June 2026",
        readTime: "4 min read",
    },
    {
        image: image4,
        category: "Business",
        title: "Decision Making Under Uncertainty",
        excerpt:
            "Learn how modern executives make confident decisions even when data is incomplete.",
        author: "GenLeaders",
        publishedAt: "June 2026",
        readTime: "6 min read",
    },
    {
        image: image5,
        category: "Technology",
        title: "The Rise of AI-Native Companies",
        excerpt:
            "Why the next generation of startups will build around AI instead of simply adopting it.",
        author: "GenLeaders",
        publishedAt: "June 2026",
        readTime: "5 min read",
    },
    {
        image: image2,
        category: "Podcast",
        title: "What Founders Wish They Knew Earlier",
        excerpt:
            "Lessons from entrepreneurs who built successful businesses through resilience and experimentation.",
        author: "GenLeaders",
        publishedAt: "June 2026",
        readTime: "8 min read",
    },
];

export default function LatestArticles() {
    return (
        <section className="py-28">
            <div className="mx-auto max-w-7xl px-6">
                <div className="mb-14 flex items-end justify-between">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-700">
                            Latest Articles
                        </p>

                        <h2 className="mt-3 text-5xl font-bold text-[#06154A]">
                            Fresh Insights Every Week
                        </h2>
                    </div>

                    <button className="font-semibold text-[#06154A] transition hover:translate-x-1">
                        Browse All →
                    </button>
                </div>

                <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                    {articles.map((article) => (
                        <ArticleCard
                            key={article.title}
                            image={article.image}
                            title={article.title}
                            excerpt={article.excerpt}
                            category={article.category}
                            author={article.author}
                            publishedAt={article.publishedAt}
                            readTime={article.readTime}
                        />
                    ))}
                </div>

                <div className="mt-16 flex justify-center">
                    <button className="rounded-full border border-[#06154A] px-8 py-4 font-semibold text-[#06154A] transition hover:bg-[#06154A] hover:text-white">
                        View More Articles
                    </button>
                </div>
            </div>
        </section>
    );
}