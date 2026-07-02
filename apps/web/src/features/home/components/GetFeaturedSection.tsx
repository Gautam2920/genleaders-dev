import { ArrowRight } from "lucide-react";

import LinkedInPreviewCard from "./LinkedInPreviewCard";
import PodcastPreviewCard from "./PodcastPreviewCard";

import linkedin1 from "@/assets/images/featured-1.jpg";
import linkedin2 from "@/assets/images/featured-2.jpg";
import linkedin3 from "@/assets/images/featured-5.jpg";

import podcast1 from "@/assets/images/featured-3.jpg";
import podcast2 from "@/assets/images/featured-4.jpg";
import podcast3 from "@/assets/images/featured-5.jpg";

import { FORMS } from "@/config/forms";

const linkedInFeatures = [
    {
        slug: "building-your-personal-brand",
        title: "Building Your Personal Brand",
        image: linkedin1,
        description:
            "See how GenLeaders showcases professionals through engaging LinkedIn stories.",
    },
    {
        slug: "founders-who-lead",
        title: "Founders Who Lead",
        image: linkedin2,
        description:
            "Explore leadership journeys from founders making an impact across industries.",
    },
    {
        slug: "future-tech-leaders",
        title: "Future Tech Leaders",
        image: linkedin3,
        description:
            "Meet innovators driving the next generation of technology and business.",
    },
];

const podcastFeatures = [
    {
        slug: "future-of-ai",
        title: "The Future of AI",
        image: podcast1,
        description:
            "A conversation on how artificial intelligence is changing leadership.",
    },
    {
        slug: "startup-lessons",
        title: "Startup Lessons",
        image: podcast2,
        description:
            "Founders share the biggest lessons from building successful companies.",
    },
    {
        slug: "innovation-mindset",
        title: "Innovation Mindset",
        image: podcast3,
        description:
            "How today's leaders build cultures that encourage innovation.",
    },
];

export default function GetFeaturedSection() {
    return (
        <section className="bg-[#06154A] py-28 text-white">
            <div className="mx-auto max-w-7xl px-6">

                <div className="mx-auto mb-20 max-w-3xl text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-300">
                        Get Featured
                    </p>

                    <h2 className="mt-4 text-5xl font-bold">
                        Share Your Story With GenLeaders
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-300">
                        Explore previous features and apply to become part of the
                        GenLeaders community.
                    </p>
                </div>

                <section className="mb-20">
                    <div className="mb-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">

                        <div>
                            <h3 className="text-3xl font-bold">
                                Featured on LinkedIn
                            </h3>

                            <p className="mt-2 text-slate-300">
                                Discover professionals who have been highlighted by
                                GenLeaders.
                            </p>
                        </div>

                        <a
                            href={FORMS.LINKEDIN}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-[#06154A] transition-all duration-300 hover:gap-3 hover:shadow-xl"
                        >
                            Get Featured on LinkedIn

                            <ArrowRight size={18} />
                        </a>
                    </div>

                    <div className="grid gap-6 lg:grid-cols-3">
                        {linkedInFeatures.map((feature) => (
                            <LinkedInPreviewCard
                                key={feature.slug}
                                {...feature}
                            />
                        ))}
                    </div>
                </section>

                <section>
                    <div className="mb-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">

                        <div>
                            <h3 className="text-3xl font-bold">
                                Featured on Podcasts
                            </h3>

                            <p className="mt-2 text-slate-300">
                                Listen to conversations with founders, leaders and
                                innovators.
                            </p>
                        </div>

                        <a
                            href={FORMS.PODCAST}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-[#06154A] transition-all duration-300 hover:gap-3 hover:shadow-xl"
                        >
                            Get Featured on Podcast

                            <ArrowRight size={18} />
                        </a>
                    </div>

                    <div className="grid gap-6 lg:grid-cols-3">
                        {podcastFeatures.map((episode) => (
                            <PodcastPreviewCard
                                key={episode.slug}
                                {...episode}
                            />
                        ))}
                    </div>
                </section>

            </div>
        </section>
    );
}