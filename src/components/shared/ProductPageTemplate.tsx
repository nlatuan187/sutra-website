'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Placeholder } from '@/components/shared/Placeholder';
import { cn } from '@/lib/utils';

interface Feature {
    title: string;
    description: string;
    icon?: React.ElementType;
}

interface ProductPageProps {
    title: string;
    tagline: string;
    description: string;
    gradient: string;
    painPoints: {
        title: string;
        items: string[];
    };
    features: Feature[];
    benefits: {
        stat: string;
        label: string;
    }[];
    heroImageLabel?: string;
}

export function ProductPageTemplate({
    title,
    tagline,
    description,
    gradient,
    painPoints,
    features,
    benefits,
    heroImageLabel
}: ProductPageProps) {
    return (
        <div className="min-h-screen pb-20">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className={cn("absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full blur-[120px] -z-10 opacity-20 bg-gradient-to-r", gradient)} />

                <div className="container mx-auto px-4 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-4xl mx-auto mb-12"
                    >
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">{title}</h1>
                        <p className={cn("text-xl md:text-2xl font-medium mb-6 bg-clip-text text-transparent bg-gradient-to-r", gradient)}>
                            {tagline}
                        </p>
                        <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed mb-8">
                            {description}
                        </p>
                        <div className="flex justify-center gap-4">
                            <Button size="lg">Get Started</Button>
                            <Button variant="secondary" size="lg">View Demo</Button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="max-w-5xl mx-auto"
                    >
                        <Placeholder type="ui" label={heroImageLabel || `${title} Dashboard`} height={500} className="w-full shadow-2xl border-white/10" />
                    </motion.div>
                </div>
            </section>

            {/* Pain Points vs Solution */}
            <section className="py-20 bg-slate-900/50 border-y border-white/5">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                        {/* Pain */}
                        <div className="bg-red-500/5 border border-red-500/10 rounded-2xl p-8">
                            <div className="flex items-center gap-3 mb-6">
                                <AlertCircle className="w-6 h-6 text-red-400" />
                                <h3 className="text-xl font-bold text-red-100">{painPoints.title}</h3>
                            </div>
                            <ul className="space-y-4">
                                {painPoints.items.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-slate-400">
                                        <span className="w-1.5 h-1.5 rounded-full bg-red-500/40 mt-2 shrink-0" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Gain (Stats) */}
                        <div className="grid grid-cols-1 gap-6">
                            {benefits.map((benefit, i) => (
                                <div key={i} className="bg-slate-800/50 border border-white/5 rounded-2xl p-6 flex items-center justify-between">
                                    <div>
                                        <div className={cn("text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r", gradient)}>
                                            {benefit.stat}
                                        </div>
                                        <div className="text-sm text-slate-400">{benefit.label}</div>
                                    </div>
                                    <CheckCircle2 className="w-8 h-8 text-slate-600" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Deep Dive */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Tính Năng Cốt Lõi</h2>
                    <div className="space-y-24 max-w-5xl mx-auto">
                        {features.map((feature, i) => (
                            <div key={i} className={cn("flex flex-col gap-12 items-center", i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse")}>
                                <div className="flex-1 space-y-6">
                                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br", gradient)}>
                                        {feature.icon && <feature.icon className="w-6 h-6 text-white" />}
                                    </div>
                                    <h3 className="text-2xl font-bold">{feature.title}</h3>
                                    <p className="text-slate-400 leading-relaxed text-lg">
                                        {feature.description}
                                    </p>
                                    <ul className="space-y-2">
                                        <li className="flex items-center gap-2 text-sm text-slate-300">
                                            <CheckCircle2 className="w-4 h-4 text-blue-500" /> Tự động hóa 100%
                                        </li>
                                        <li className="flex items-center gap-2 text-sm text-slate-300">
                                            <CheckCircle2 className="w-4 h-4 text-blue-500" /> Tích hợp đa nền tảng
                                        </li>
                                    </ul>
                                </div>
                                <div className="flex-1 w-full">
                                    <Placeholder type="ui" label={`${feature.title} Interface`} height={300} className="w-full" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 text-center border-t border-white/5">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-8">Bắt đầu với {title} ngay hôm nay</h2>
                    <Button size="lg" className={cn("bg-gradient-to-r", gradient)}>
                        Đăng Ký Tư Vấn <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                </div>
            </section>
        </div>
    );
}
