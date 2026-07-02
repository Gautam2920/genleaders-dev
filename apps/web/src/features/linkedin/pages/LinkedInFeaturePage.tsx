import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";

import cover from "@/assets/images/featured-1.jpg";

import { FORMS } from "@/config/forms";

export default function LinkedInFeaturePage() {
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

                <div className="mt-10">

                    <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold uppercase tracking-widest text-blue-700">
                        LinkedIn Feature
                    </span>

                    <h1 className="mt-6 text-5xl font-bold leading-tight text-[#06154A]">
                        {title}
                    </h1>

                    <p className="mt-6 text-lg leading-8 text-slate-600">
                        This page showcases one of the professionals featured by
                        GenLeaders. Later this content will be fetched dynamically
                        from the backend.
                    </p>

                </div>

                <img
                    src={cover}
                    alt={title}
                    className="mt-12 h-[500px] w-full rounded-3xl object-cover"
                />

                <div className="prose prose-lg mt-14 max-w-none">

                    <p>
                        Every LinkedIn feature will have its own dedicated page.
                    </p>

                    <p>
                        The content manager will be able to upload:
                    </p>

                    <ul>
                        <li>Cover Image</li>
                        <li>Person Name</li>
                        <li>Feature Title</li>
                        <li>Description</li>
                        <li>LinkedIn Post URL</li>
                    </ul>

                    <p>
                        This page will eventually embed the original LinkedIn post
                        while also providing additional context about the featured
                        individual.
                    </p>

                </div>

            </section>

            <section className="border-t border-slate-200 bg-white py-16">

                <div className="mx-auto flex max-w-5xl items-center justify-between px-6">

                    <div>
                        <h3 className="text-3xl font-bold text-[#06154A]">
                            Want to be featured next?
                        </h3>

                        <p className="mt-2 text-slate-600">
                            Submit your profile through our application form.
                        </p>
                    </div>

                    <a
                        href={FORMS.LINKEDIN}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#06154A] px-7 py-4 font-semibold text-white transition hover:gap-3"
                    >
                        Get Featured

                        <ArrowRight size={18} />
                    </a>

                </div>

            </section>

        </main>
    );
}