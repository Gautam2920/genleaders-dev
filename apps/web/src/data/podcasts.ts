import image1 from "@/assets/images/featured-3.jpg";
import image2 from "@/assets/images/featured-4.jpg";
import image3 from "@/assets/images/featured-5.jpg";
import type { Podcast } from "@/types/podcast";

export const podcasts: Podcast[] = [
    {
        id: 1,
        slug: "future-of-ai",
        title: "The Future of AI",
        description:
            "How artificial intelligence is transforming leadership.",
        image: image1,
    },
    {
        id: 2,
        slug: "startup-lessons",
        title: "Startup Lessons",
        description:
            "Founders discuss the biggest lessons from building successful businesses.",
        image: image2,
    },
    {
        id: 3,
        slug: "innovation-mindset",
        title: "Innovation Mindset",
        description:
            "Building organizations that encourage experimentation.",
        image: image3,
    },
];