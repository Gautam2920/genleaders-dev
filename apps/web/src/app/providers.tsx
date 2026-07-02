import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";

import { AppRouter } from "./router";

const queryClient = new QueryClient();

export function AppProviders() {
    return (
        <HelmetProvider>
            <QueryClientProvider client={queryClient}>
                <AppRouter />
            </QueryClientProvider>
        </HelmetProvider>
    );
}