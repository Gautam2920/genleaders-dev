export default function FeaturedHeroCard() {
    return (
        <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">

            <div className="h-60 overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80"
                    alt="Leadership meeting"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
            </div>

            <div className="p-8">

                <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
                    Featured Story
                </span>

                <h2 className="mt-5 text-3xl font-bold leading-tight text-slate-900">
                    The Future of Leadership in the AI Era
                </h2>

                <p className="mt-4 leading-7 text-slate-600">
                    Discover how artificial intelligence is transforming executive
                    decision-making, strategic thinking, and the future of organizational
                    leadership.
                </p>

                <div className="mt-8 flex items-center justify-between">

                    <div>
                        <p className="text-sm font-medium text-slate-900">
                            Technology
                        </p>

                        <p className="text-sm text-slate-500">
                            5 min read
                        </p>
                    </div>

                    <button className="font-semibold text-[#06154A] transition-all duration-300 group-hover:translate-x-1">
                        Read Article →
                    </button>

                </div>

            </div>

        </article>
    );
}