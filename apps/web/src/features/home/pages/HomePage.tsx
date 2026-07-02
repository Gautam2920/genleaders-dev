import Hero from "../components/Hero";
import FeaturedArticles from "../components/FeaturedArticles";
import BrowseCategories from "../components/BrowseCategories";
import LatestArticles from "../components/LatestArticles";
import GetFeaturedSection from "../components/GetFeaturedSection";
import NewsletterSection from "../components/NewsLetterSection";

export default function HomePage() {
    return (
        <>
            <Hero />
            <FeaturedArticles />
            <LatestArticles />
            <GetFeaturedSection />
            <BrowseCategories />
            <NewsletterSection />
        </>
    );
}