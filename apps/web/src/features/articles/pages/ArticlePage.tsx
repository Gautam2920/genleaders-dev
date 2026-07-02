import { useParams } from "react-router-dom";

export default function ArticlePage() {
    const { slug } = useParams();

    return (
        <section className="py-24">
            <div className="mx-auto max-w-4xl px-6">

                <p className="mb-4 text-sm uppercase tracking-widest text-blue-700">
                    Leadership
                </p>

                <h1 className="text-6xl font-bold leading-tight text-[#06154A]">
                    {slug?.replaceAll("-", " ")}
                </h1>

                <div className="mt-6 flex gap-6 text-slate-500">
                    <span>GenLeaders</span>
                    <span>June 2026</span>
                    <span>6 min read</span>
                </div>

                <img
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1600&q=80"
                    className="mt-12 h-[450px] w-full rounded-3xl object-cover"
                    alt=""
                />

                <div className="prose prose-lg mt-14 max-w-none">

                    <p>
                        This is a placeholder article page.
                    </p>

                    <p>
                        Later this content will come directly from PostgreSQL
                        through our Express backend.
                    </p>

                </div>

            </div>
        </section>
    );
}