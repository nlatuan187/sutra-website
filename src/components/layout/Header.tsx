import React from 'react';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Placeholder } from '@/components/shared/Placeholder';

export function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-slate-950/80 backdrop-blur-md">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <Placeholder type="logo" label="SUTRA LAB" width={120} height={32} />
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    <Link href="/products/markify" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                        Markify
                    </Link>
                    <Link href="/products/execumate" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                        Execumate
                    </Link>
                    <Link href="/products/ai-fashion" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                        AI Fashion
                    </Link>
                    <Link href="/products/flowhub" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                        Flowhub
                    </Link>
                    <Link href="/about" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                        About
                    </Link>
                </nav>

                {/* CTA & Mobile Menu */}
                <div className="flex items-center gap-4">
                    <Link
                        href="/contact"
                        className="hidden md:inline-flex h-9 items-center justify-center rounded-full bg-white px-4 text-sm font-medium text-slate-950 hover:bg-slate-200 transition-colors"
                    >
                        Contact Sales
                    </Link>
                    <button className="md:hidden p-2 text-slate-300 hover:text-white">
                        <Menu className="w-6 h-6" />
                    </button>
                </div>
            </div>
        </header>
    );
}
