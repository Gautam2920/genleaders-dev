import { ArrowRight, Mail } from "lucide-react";

export default function NewsletterSection() {
    return (
        <section className="bg-slate-50 py-28">
            <div className="mx-auto max-w-5xl px-6">
                <div className="overflow-hidden rounded-[2rem] bg-[#06154A] p-12 text-center text-white shadow-2xl lg:p-20">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white/10">
                        <Mail size={36} />
                    </div>

                    <h2 className="mt-8 text-5xl font-bold">
                        Stay Ahead of the Curve
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                        Receive leadership insights, exclusive interviews, AI trends,
                        business strategies and the latest GenLeaders content directly
                        in your inbox.
                    </p>

                    <form className="mx-auto mt-12 flex max-w-2xl flex-col gap-4 sm:flex-row">
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            className="flex-1 rounded-full border border-white/10 bg-white px-6 py-4 text-slate-900 outline-none focus:ring-4 focus:ring-blue-400"
                        />

                        <button
                            type="submit"
                            className="flex items-center justify-center gap-2 rounded-full bg-blue-600 px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-blue-700 hover:gap-3"
                        >
                            Subscribe

                            <ArrowRight size={18} />
                        </button>
                    </form>

                    <p className="mt-6 text-sm text-slate-400">
                        No spam. Unsubscribe anytime.
                    </p>
                </div>
            </div>
        </section>
    );
}