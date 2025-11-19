'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Brain, Shirt, BarChart3, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Placeholder } from '@/components/shared/Placeholder';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const products = [
  {
    id: 'markify',
    name: 'Markify',
    desc: 'Tự động hóa Marketing. Tạo video, đăng bài, tương tác 24/7.',
    icon: Zap,
    href: '/products/markify',
    colSpan: 'md:col-span-6'
  },
  {
    id: 'execumate',
    name: 'Execumate',
    desc: 'Trợ lý Điều hành AI. Clone kiến thức CEO & quản lý lịch trình.',
    icon: Brain,
    href: '/products/execumate',
    colSpan: 'md:col-span-6'
  },
  {
    id: 'ai-fashion',
    name: 'AI Fashion',
    desc: 'Studio thời trang ảo. Virtual Try-On & Photoshoot.',
    icon: Shirt,
    href: '/products/ai-fashion',
    colSpan: 'md:col-span-6'
  },
  {
    id: 'flowhub',
    name: 'Flowhub',
    desc: 'Hệ điều hành Vận hành. Số hóa tri thức doanh nghiệp.',
    icon: BarChart3,
    href: '/products/flowhub',
    colSpan: 'md:col-span-6'
  }
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-950">
      {/* Hero Section - Asymmetric & Bold */}
      <section className="pt-32 pb-20 border-b border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-5 space-y-8">
              <motion.h1
                initial="initial"
                animate="animate"
                variants={fadeInUp}
                className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] text-white"
              >
                Your AI <br />
                Operating System.
              </motion.h1>
              <motion.p
                initial="initial"
                animate="animate"
                variants={fadeInUp}
                transition={{ delay: 0.1 }}
                className="text-xl text-slate-400 leading-relaxed font-medium"
              >
                Giải phóng doanh nghiệp khỏi lãng phí. Tự động hóa toàn diện từ Marketing, Điều hành đến Vận hành.
              </motion.p>
              <motion.div
                initial="initial"
                animate="animate"
                variants={fadeInUp}
                transition={{ delay: 0.2 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Button size="lg" className="w-full sm:w-auto">
                  Khám Phá Ngay
                </Button>
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  Liên Hệ Tư Vấn
                </Button>
              </motion.div>

              <div className="pt-8 flex items-center gap-6 text-sm text-slate-500 font-medium">
                <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-500" /> Self-Hosting</span>
                <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-500" /> E2EE Security</span>
              </div>
            </div>

            {/* Right: Visual */}
            <div className="lg:col-span-7 relative">
              <div className="absolute inset-0 bg-blue-500/10 blur-[100px] rounded-full -z-10" />
              <Placeholder type="ui" label="SutraLab OS Dashboard" height={600} className="w-full shadow-2xl border-white/10 bg-slate-900/80 backdrop-blur-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof - Clean Strip */}
      <section className="py-10 border-b border-white/5 bg-slate-900/30">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-8">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">
            Tin dùng bởi
          </p>
          <div className="flex-1 flex flex-wrap items-center justify-between gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
            {[...Array(5)].map((_, i) => (
              <Placeholder key={i} type="logo" label={`Partner ${i + 1}`} width={100} height={32} />
            ))}
          </div>
        </div>
      </section>

      {/* Products - Bento Grid */}
      <section className="py-32">
        <div className="container mx-auto px-4">
          <div className="mb-16">
            <h2 className="text-4xl font-bold mb-6">Hệ Sinh Thái</h2>
            <p className="text-xl text-slate-400 max-w-2xl">
              Bộ công cụ toàn diện cho doanh nghiệp số.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {products.map((product, index) => (
              <Link href={product.href} key={product.id} className={product.colSpan}>
                <div className="bento-card group h-full min-h-[300px] relative overflow-hidden">
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:border-blue-500 transition-colors duration-300">
                      <product.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-400 transition-colors">{product.name}</h3>
                    <p className="text-slate-400 text-lg leading-relaxed mb-8 flex-1">
                      {product.desc}
                    </p>
                    <div className="flex items-center text-sm font-bold text-white group-hover:translate-x-2 transition-transform">
                      Tìm hiểu thêm <ArrowRight className="ml-2 w-4 h-4" />
                    </div>
                  </div>

                  {/* Subtle Grid Background on Hover */}
                  <div className="absolute inset-0 bg-grid-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats - High Contrast Bar */}
      <section className="py-24 border-y border-white/5 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="text-center px-4">
              <div className="text-5xl font-bold text-white mb-2">757B$</div>
              <p className="text-slate-400 font-medium">Thị trường AI 2025</p>
            </div>
            <div className="text-center px-4 pt-8 md:pt-0">
              <div className="text-5xl font-bold text-white mb-2">19.2%</div>
              <p className="text-slate-400 font-medium">Tăng trưởng CAGR</p>
            </div>
            <div className="text-center px-4 pt-8 md:pt-0">
              <div className="text-5xl font-bold text-white mb-2">170K+</div>
              <p className="text-slate-400 font-medium">Doanh nghiệp VN</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA - Simple & Direct */}
      <section className="py-32 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Sẵn sàng chuyển đổi số?</h2>
          <div className="flex justify-center gap-4">
            <Button size="lg" className="px-12">
              Đặt Lịch Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
