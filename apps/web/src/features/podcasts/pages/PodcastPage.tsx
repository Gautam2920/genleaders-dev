import { ArrowLeft, ArrowRight, PlayCircle } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import cover from "@/assets/images/featured-3.jpg";

import { FORMS } from "@/config/forms";

export default function PodcastPage() {
    const { slug } = useParams();

    const title = slug
        ?.split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

    return (
        <main className="bg-slate-50">

            <section className="mx-auto max-w-5xl px-6 py-20">

                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-slate-600 transition hover:text-[#06154A]"
                >
                    <ArrowLeft size={18} />
                    Back to Home
                </Link>

                <span className="mt-10 inline-block rounded-full bg-purple-100 px-4 py-2 text-sm font-semibold uppercase tracking-widest text-purple-700">
                    Podcast
                </span>

                <h1 className="mt-6 text-5xl font-bold leading-tight text-[#06154A]">
                    {title}
                </h1>

                <p className="mt-6 text-lg leading-8 text-slate-600">
                    A dedicated podcast page with episode information,
                    description and embedded media.
                </p>

                <img
                    src={cover}
                    alt={title}
                    className="mt-12 h-[500px] w-full rounded-3xl object-cover"
                />

                <div className="mt-10 rounded-3xl bg-[#06154A] p-12 text-center text-white">

                    <PlayCircle
                        size={70}
                        className="mx-auto"
                    />

                    <h2 className="mt-6 text-3xl font-bold">
                        Spotify / YouTube Player
                    </h2>

                    <p className="mt-4 text-slate-300">
                        We'll embed the podcast player here from YouTube or Spotify.
                    </p>

                </div>

            </section>

            <section className="border-t border-slate-200 bg-white py-16">

                <div className="mx-auto flex max-w-5xl items-center justify-between px-6">

                    <div>
                        <h3 className="text-3xl font-bold text-[#06154A]">
                            Interested in being a guest?
                        </h3>

                        <p className="mt-2 text-slate-600">
                            Apply to be featured on the GenLeaders Podcast.
                        </p>
                    </div>

                    <a
                        href={FORMS.PODCAST}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#06154A] px-7 py-4 font-semibold text-white transition hover:gap-3"
                    >
                        Apply for Podcast

                        <ArrowRight size={18} />
                    </a>

                </div>

            </section>

        </main>
    );
}