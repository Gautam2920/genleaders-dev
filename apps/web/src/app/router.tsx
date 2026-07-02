import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

import { ROUTES } from "@/config/routes";

import MainLayout from "@/shared/layout/MainLayout";

import HomePage from "@/features/home/pages/HomePage";

import ArticlesPage from "@/features/articles/pages/ArticlesPage";
import ArticlePage from "@/features/articles/pages/ArticlePage";

import PodcastsPage from "@/features/podcasts/pages/PodcastsPage";
import PodcastPage from "@/features/podcasts/pages/PodcastPage";

import LinkedInPage from "@/features/linkedin/pages/LinkedInPage";
import LinkedInFeaturePage from "@/features/linkedin/pages/LinkedInFeaturePage";

import AboutPage from "@/features/about/pages/AboutPage";

export function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<MainLayout />}>
                    {/* Home */}
                    <Route
                        index
                        element={<HomePage />}
                    />

                    {/* Articles */}
                    <Route
                        path={ROUTES.ARTICLES}
                        element={<ArticlesPage />}
                    />

                    <Route
                        path={`${ROUTES.ARTICLES}/:slug`}
                        element={<ArticlePage />}
                    />

                    {/* Podcasts */}
                    <Route
                        path={ROUTES.PODCASTS}
                        element={<PodcastsPage />}
                    />

                    <Route
                        path={`${ROUTES.PODCASTS}/:slug`}
                        element={<PodcastPage />}
                    />

                    {/* LinkedIn */}
                    <Route
                        path={ROUTES.LINKEDIN}
                        element={<LinkedInPage />}
                    />

                    <Route
                        path={`${ROUTES.LINKEDIN}/:slug`}
                        element={<LinkedInFeaturePage />}
                    />

                    {/* About */}
                    <Route
                        path={ROUTES.ABOUT}
                        element={<AboutPage />}
                    />
                </Route>

                {/* 404 */}
                <Route
                    path="*"
                    element={
                        <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
                            <div className="text-center">
                                <h1 className="text-7xl font-bold text-[#06154A]">
                                    404
                                </h1>

                                <p className="mt-4 text-lg text-slate-600">
                                    The page you're looking for doesn't exist.
                                </p>

                                <Link
                                    to={ROUTES.HOME}
                                    className="mt-8 inline-flex rounded-full bg-[#06154A] px-6 py-3 font-semibold text-white transition hover:opacity-90"
                                >
                                    Go Home
                                </Link>
                            </div>
                        </main>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}