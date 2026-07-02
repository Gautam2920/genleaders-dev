import { categories } from "@/data/categories";

export default function BrowseCategories() {
    return (
        <section className="bg-slate-50 py-24">
            <div className="mx-auto max-w-7xl px-6">

                <div className="max-w-2xl">

                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-700">
                        Browse by Category
                    </p>

                    <h2 className="mt-3 text-5xl font-bold text-[#06154A]">
                        Explore What Matters Most
                    </h2>

                    <p className="mt-5 text-lg leading-8 text-slate-600">
                        Discover articles, podcasts and insights across every
                        category.
                    </p>

                </div>

                <div className="mt-14 flex flex-wrap gap-5">

                    {categories.map((category) => (
                        <button
                            key={category}
                            className="rounded-full border border-slate-300 bg-white px-7 py-4 text-base font-medium text-slate-700 transition-all duration-300 hover:-translate-y-1 hover:border-[#06154A] hover:bg-[#06154A] hover:text-white hover:shadow-lg"
                        >
                            {category}
                        </button>
                    ))}

                </div>

            </div>
        </section>
    );
}