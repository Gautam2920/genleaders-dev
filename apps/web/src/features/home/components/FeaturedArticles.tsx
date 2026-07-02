import ArticleCard from "@/shared/ui/ArticleCard";

import featuredImage from "@/assets/images/featured-1.jpg";
import secondImage from "@/assets/images/featured-2.jpg";
import thirdImage from "@/assets/images/featured-3.jpg";

export default function FeaturedArticles() {
    return (
        <section className="bg-slate-50 py-24">
            <div className="mx-auto max-w-7xl px-6">

                <div className="mb-14 flex items-end justify-between">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-700">
                            Featured Stories
                        </p>

                        <h2 className="mt-4 text-5xl font-bold text-[#06154A]">
                            Stories Worth Reading
                        </h2>
                    </div>

                    <button className="font-semibold text-[#06154A] transition hover:translate-x-1">
                        View All →
                    </button>
                </div>

                <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">

                    <ArticleCard
                        featured
                        image={featuredImage}
                        category="Artificial Intelligence"
                        title="How AI is Reshaping Executive Decision Making"
                        excerpt="Artificial intelligence is becoming a strategic partner for executives, changing how leaders make high-impact business decisions."
                        author="GenLeaders"
                        publishedAt="June 2026"
                        readTime="6 min read"
                    />

                    <div className="flex flex-col gap-8">

                        <ArticleCard
                            image={secondImage}
                            category="Leadership"
                            title="Building Teams That Thrive Under Pressure"
                            excerpt="High-performing teams aren't built overnight. They're shaped through trust, communication and adaptability."
                            author="GenLeaders"
                            publishedAt="June 2026"
                            readTime="4 min read"
                        />

                        <ArticleCard
                            image={thirdImage}
                            category="Innovation"
                            title="Innovation Starts With Better Questions"
                            excerpt="Great leaders rarely begin with answers. They begin with curiosity."
                            author="GenLeaders"
                            publishedAt="June 2026"
                            readTime="5 min read"
                        />

                    </div>

                </div>

            </div>
        </section>
    );
}