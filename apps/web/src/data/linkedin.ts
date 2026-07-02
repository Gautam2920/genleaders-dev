import image1 from "@/assets/images/featured-1.jpg";
import image2 from "@/assets/images/featured-2.jpg";
import image3 from "@/assets/images/featured-5.jpg";
import type { LinkedInFeature } from "@/types/linkedin";

export const linkedInFeatures: LinkedInFeature[] = [
    {
        id: 1,
        slug: "building-your-personal-brand",
        title: "Building Your Personal Brand",
        description:
            "Discover how professionals grow their influence through GenLeaders.",
        image: image1,
    },
    {
        id: 2,
        slug: "founders-who-lead",
        title: "Founders Who Lead",
        description:
            "Leadership journeys from founders making an impact.",
        image: image2,
    },
    {
        id: 3,
        slug: "future-tech-leaders",
        title: "Future Tech Leaders",
        description:
            "Meet innovators shaping tomorrow's technology landscape.",
        image: image3,
    },
];