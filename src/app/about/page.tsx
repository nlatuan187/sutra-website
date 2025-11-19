'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Settings, Users } from 'lucide-react';
import { Placeholder } from '@/components/shared/Placeholder';

export default function AboutPage() {
    return (
        <div className="min-h-screen pb-20">
            {/* Hero */}
            <section className="pt-32 pb-20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[100px] -z-10" />
                <div className="container mx-auto px-4 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-bold mb-8 tracking-tight"
                    >
                        Về Sutra Lab
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed"
                    >
                        Chúng tôi không chỉ cung cấp công cụ AI. Chúng tôi kiến tạo <span className="text-white font-semibold">Hệ điều hành Vận hành Doanh nghiệp</span> bằng Trí tuệ Nhân tạo.
                    </motion.p>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-20 bg-slate-900/50 border-y border-white/5">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-5xl mx-auto items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-6 text-blue-400">Sứ Mệnh</h2>
                            <p className="text-slate-400 text-lg leading-relaxed mb-8">
                                Giải quyết triệt để sự lãng phí tài nguyên tri thức, quá tải thông tin và quy trình sản xuất nội dung tốn kém. Giúp doanh nghiệp chuyển đổi từ vận hành thủ công sang tự động hóa thông minh.
                            </p>

                            <h2 className="text-3xl font-bold mb-6 text-purple-400">Tầm Nhìn</h2>
                            <p className="text-slate-400 text-lg leading-relaxed">
                                Doanh nghiệp nào sở hữu và khai thác được "bộ não số" của riêng mình sớm nhất, doanh nghiệp đó sẽ dẫn đầu thị trường. Sutra Lab đồng hành cùng doanh nghiệp trên hành trình đó.
                            </p>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 blur-3xl -z-10" />
                            <Placeholder type="ui" label="Mission Visualization" height={400} className="w-full border-white/10" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Giá Trị Cốt Lõi</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {[
                            {
                                title: "May Đo Riêng Biệt",
                                desc: "Giải pháp được thiết kế tùy chỉnh cho từng doanh nghiệp, không phải công cụ đại trà.",
                                icon: Settings,
                                color: "text-blue-400"
                            },
                            {
                                title: "Bảo Mật Tuyệt Đối",
                                desc: "Cam kết Self-Hosting và Mã hóa đầu-cuối. Dữ liệu của bạn là tài sản của bạn.",
                                icon: Shield,
                                color: "text-green-400"
                            },
                            {
                                title: "Hiệu Suất Thực Tế",
                                desc: "Tập trung vào ROI: Giảm chi phí, Tăng năng suất và Tăng trưởng doanh thu.",
                                icon: Zap,
                                color: "text-yellow-400"
                            }
                        ].map((item, i) => (
                            <div key={i} className="bg-slate-900 border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all group">
                                <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 ${item.color} group-hover:scale-110 transition-transform`}>
                                    <item.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                                <p className="text-slate-400 leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-20 border-t border-white/5">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-16">Đội Ngũ Lãnh Đạo</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex flex-col items-center">
                                <div className="w-40 h-40 rounded-full bg-slate-800 mb-6 overflow-hidden border-2 border-white/10">
                                    <Placeholder type="ui" label="Avatar" className="w-full h-full rounded-none border-none" />
                                </div>
                                <h3 className="text-xl font-bold mb-1">Leader Name</h3>
                                <p className="text-slate-400 text-sm">Position / Title</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
