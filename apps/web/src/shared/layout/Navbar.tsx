import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

import Container from "./Container";
import Button from "@/shared/ui/Button";

import { navigation } from "@/data/navigation";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
            <Container className="flex h-20 items-center justify-between">

                <Link
                    to="/"
                    className="text-3xl font-black tracking-tight text-[#06154A]"
                >
                    GenLeaders
                </Link>

                <nav className="hidden items-center gap-8 lg:flex">
                    {navigation.map((link) =>
                        link.href.startsWith("#") ? (
                            <a
                                key={link.label}
                                href={link.href}
                                className="text-sm font-semibold text-slate-600 transition hover:text-[#06154A]"
                            >
                                {link.label}
                            </a>
                        ) : (
                            <NavLink
                                key={link.label}
                                to={link.href}
                                className={({ isActive }) =>
                                    `relative text-sm font-semibold transition ${isActive
                                        ? "text-[#06154A]"
                                        : "text-slate-600 hover:text-[#06154A]"
                                    }`
                                }
                            >
                                {({ isActive }) => (
                                    <>
                                        {link.label}

                                        {isActive && (
                                            <span className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-[#06154A]" />
                                        )}
                                    </>
                                )}
                            </NavLink>
                        )
                    )}
                </nav>

                <div className="hidden lg:block">
                    <Button>Subscribe to Newsletter</Button>
                </div>

                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="rounded-xl p-2 transition hover:bg-slate-100 lg:hidden"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

            </Container>

            {isOpen && (
                <div className="border-t border-slate-200 bg-white lg:hidden">
                    <Container className="flex flex-col py-4">

                        {navigation.map((link) =>
                            link.href.startsWith("#") ? (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="rounded-xl px-2 py-3 font-medium text-slate-700 transition hover:bg-slate-100"
                                >
                                    {link.label}
                                </a>
                            ) : (
                                <NavLink
                                    key={link.label}
                                    to={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className={({ isActive }) =>
                                        `rounded-xl px-2 py-3 font-medium transition ${isActive
                                            ? "bg-slate-100 text-[#06154A]"
                                            : "text-slate-700 hover:bg-slate-100"
                                        }`
                                    }
                                >
                                    {link.label}
                                </NavLink>
                            )
                        )}

                        <div className="mt-4">
                            <Button className="w-full">
                                Subscribe
                            </Button>
                        </div>

                    </Container>
                </div>
            )}
        </header>
    );
}