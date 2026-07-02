import { Link } from "react-router-dom";

interface LinkedInPreviewCardProps {
    slug: string;
    title: string;
    image: string;
    description: string;
}

export default function LinkedInPreviewCard({
    slug,
    title,
    image,
    description,
}: LinkedInPreviewCardProps) {
    return (
        <Link
            to={`/linkedin/${slug}`}
            className="group block overflow-hidden rounded-2xl bg-white/5 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10"
        >
            <div className="flex gap-4 p-3">
                <img
                    src={image}
                    alt={title}
                    className="h-24 w-24 rounded-xl object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="flex flex-1 flex-col justify-center">
                    <h4 className="font-semibold transition group-hover:text-blue-300">
                        {title}
                    </h4>

                    <p className="mt-2 text-sm leading-6 text-slate-300">
                        {description}
                    </p>

                    <span className="mt-3 text-sm font-semibold text-blue-300">
                        View Feature →
                    </span>
                </div>
            </div>
        </Link>
    );
}