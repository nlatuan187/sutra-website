'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

export default function ContactPage() {
    return (
        <div className="min-h-screen pb-20">
            <section className="pt-32 pb-12 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl md:text-6xl font-bold mb-6"
                >
                    Liên Hệ Với Chúng Tôi
                </motion.h1>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                    Sẵn sàng chuyển đổi số? Hãy để lại thông tin, đội ngũ chuyên gia của Sutra Lab sẽ liên hệ tư vấn giải pháp phù hợp nhất.
                </p>
            </section>

            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                        {/* Contact Info */}
                        <div className="space-y-8">
                            <div className="bg-slate-900/50 border border-white/10 rounded-2xl p-8">
                                <h3 className="text-xl font-bold mb-6 text-white">Thông Tin Liên Hệ</h3>
                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0 text-blue-400">
                                            <MapPin className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-slate-400 mb-1">Địa chỉ</p>
                                            <p className="text-white font-medium">Tầng 2 - CT3, The Pride Building, Tố Hữu, Hà Đông, Hà Nội</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center shrink-0 text-purple-400">
                                            <Phone className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-slate-400 mb-1">Hotline</p>
                                            <p className="text-white font-medium">(+84) 858 - 721 - 592</p>
                                            <p className="text-white font-medium">(+84) 923 - 370 - 804</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center shrink-0 text-emerald-400">
                                            <Mail className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-sm text-slate-400 mb-1">Email</p>
                                            <p className="text-white font-medium">minhtq@sutralab.com</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Form */}
                        <div className="bg-slate-900 border border-white/10 rounded-2xl p-8 md:p-10">
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="name">Họ và tên</Label>
                                        <Input id="name" placeholder="Nguyễn Văn A" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Số điện thoại</Label>
                                        <Input id="phone" placeholder="0912..." />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="email">Email doanh nghiệp</Label>
                                    <Input id="email" type="email" placeholder="name@company.com" />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="company">Tên doanh nghiệp</Label>
                                    <Input id="company" placeholder="Công ty TNHH..." />
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="product">Sản phẩm quan tâm</Label>
                                    <select
                                        id="product"
                                        className="flex h-11 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm ring-offset-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 text-white"
                                    >
                                        <option value="" className="bg-slate-900">Chọn sản phẩm...</option>
                                        <option value="markify" className="bg-slate-900">Markify (Marketing)</option>
                                        <option value="execumate" className="bg-slate-900">Execumate (CEO Assistant)</option>
                                        <option value="ai-fashion" className="bg-slate-900">AI Fashion</option>
                                        <option value="flowhub" className="bg-slate-900">Flowhub (Operations)</option>
                                        <option value="all" className="bg-slate-900">Tư vấn tổng thể</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="message">Lời nhắn</Label>
                                    <Textarea id="message" placeholder="Mô tả nhu cầu của bạn..." />
                                </div>

                                <Button size="lg" className="w-full">
                                    Gửi Yêu Cầu <Send className="ml-2 w-4 h-4" />
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
