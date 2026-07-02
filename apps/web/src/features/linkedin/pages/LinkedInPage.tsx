import { linkedInFeatures } from "@/data/linkedin";
import LinkedInPreviewCard from "@/features/home/components/LinkedInPreviewCard";

export default function LinkedInPage() {
    return (
        <main className="bg-slate-50 py-20">
            <div className="mx-auto max-w-7xl px-6">

                <div className="mb-14">
                    <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-700">
                        LinkedIn Features
                    </p>

                    <h1 className="mt-3 text-5xl font-bold text-[#06154A]">
                        Featured Professionals
                    </h1>

                    <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
                        Meet professionals who have shared their stories through
                        GenLeaders.
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-3">
                    {linkedInFeatures.map((feature) => (
                        <LinkedInPreviewCard
                            key={feature.id}
                            slug={feature.slug}
                            title={feature.title}
                            image={feature.image}
                            description={feature.description}
                        />
                    ))}
                </div>

            </div>
        </main>
    );
}