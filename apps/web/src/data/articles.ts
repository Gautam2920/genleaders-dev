import image1 from "@/assets/images/featured-1.jpg";
import image2 from "@/assets/images/featured-2.jpg";
import image3 from "@/assets/images/featured-3.jpg";
import image4 from "@/assets/images/featured-4.jpg";
import image5 from "@/assets/images/featured-5.jpg";

import type { Article } from "@/types/article";

export const articles: Article[] = [
    {
        id: 1,
        slug: "how-ai-is-reshaping-executive-decision-making",
        title: "How AI is Reshaping Executive Decision Making",
        excerpt:
            "Artificial intelligence is becoming a strategic partner for executives making high-impact business decisions.",
        content:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. This content will later come from PostgreSQL.",
        author: "GenLeaders",
        category: "Artificial Intelligence",
        publishedAt: "June 2026",
        readTime: "6 min read",
        featured: true,
        image: image1,
    },
    {
        id: 2,
        slug: "building-teams-that-thrive-under-pressure",
        title: "Building Teams That Thrive Under Pressure",
        excerpt:
            "Leadership today requires adaptability, trust and communication.",
        content: "Lorem ipsum dolor sit amet.",
        author: "GenLeaders",
        category: "Leadership",
        publishedAt: "June 2026",
        readTime: "5 min read",
        featured: false,
        image: image2,
    },
    {
        id: 3,
        slug: "innovation-starts-with-better-questions",
        title: "Innovation Starts With Better Questions",
        excerpt:
            "Great leaders don't always have the answers. They ask better questions.",
        content: "Lorem ipsum dolor sit amet.",
        author: "GenLeaders",
        category: "Innovation",
        publishedAt: "June 2026",
        readTime: "4 min read",
        featured: false,
        image: image3,
    },
    {
        id: 4,
        slug: "decision-making-under-uncertainty",
        title: "Decision Making Under Uncertainty",
        excerpt:
            "Learn how modern executives make confident decisions with imperfect information.",
        content: "Lorem ipsum dolor sit amet.",
        author: "GenLeaders",
        category: "Business",
        publishedAt: "June 2026",
        readTime: "7 min read",
        featured: false,
        image: image4,
    },
    {
        id: 5,
        slug: "the-rise-of-ai-native-companies",
        title: "The Rise of AI-Native Companies",
        excerpt:
            "The next generation of startups will be AI-first rather than AI-enabled.",
        content: "Lorem ipsum dolor sit amet.",
        author: "GenLeaders",
        category: "Technology",
        publishedAt: "June 2026",
        readTime: "5 min read",
        featured: false,
        image: image5,
    },
];