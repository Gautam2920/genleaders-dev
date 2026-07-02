import { podcasts } from "@/data/podcasts";
import PodcastPreviewCard from "@/features/home/components/PodcastPreviewCard";

export default function PodcastsPage() {
    return (
        <main className="bg-slate-50 py-20">
            <div className="mx-auto max-w-7xl px-6">

                <div className="mb-14">
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-purple-700">
                        Podcasts
                    </p>

                    <h1 className="mt-3 text-5xl font-bold text-[#06154A]">
                        Podcast Episodes
                    </h1>

                    <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
                        Listen to conversations with founders, creators and industry
                        leaders.
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-3">
                    {podcasts.map((podcast) => (
                        <PodcastPreviewCard
                            key={podcast.id}
                            slug={podcast.slug}
                            title={podcast.title}
                            image={podcast.image}
                            description={podcast.description}
                        />
                    ))}
                </div>

            </div>
        </main>
    );
}