import React from 'react';
import Link from 'next/link';
import { Placeholder } from '@/components/shared/Placeholder';

export function Footer() {
    return (
        <footer className="border-t border-white/5 bg-slate-950 py-12 md:py-16">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Placeholder type="logo" label="SUTRA LAB" width={140} height={40} />
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Your AI Operating System - Your Market.
                            <br />
                            Kiến tạo Hệ điều hành Vận hành Doanh nghiệp bằng Trí tuệ Nhân tạo.
                        </p>
                    </div>

                    {/* Products */}
                    <div>
                        <h3 className="font-semibold text-white mb-4">Products</h3>
                        <ul className="space-y-2">
                            <li><Link href="/products/markify" className="text-sm text-slate-400 hover:text-white transition-colors">Markify</Link></li>
                            <li><Link href="/products/execumate" className="text-sm text-slate-400 hover:text-white transition-colors">Execumate</Link></li>
                            <li><Link href="/products/ai-fashion" className="text-sm text-slate-400 hover:text-white transition-colors">AI Fashion</Link></li>
                            <li><Link href="/products/flowhub" className="text-sm text-slate-400 hover:text-white transition-colors">Flowhub</Link></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="font-semibold text-white mb-4">Company</h3>
                        <ul className="space-y-2">
                            <li><Link href="/about" className="text-sm text-slate-400 hover:text-white transition-colors">About Us</Link></li>
                            <li><Link href="/contact" className="text-sm text-slate-400 hover:text-white transition-colors">Contact</Link></li>
                            <li><Link href="#" className="text-sm text-slate-400 hover:text-white transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="text-sm text-slate-400 hover:text-white transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-semibold text-white mb-4">Contact</h3>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li>Tầng 2 - CT3, The Pride Building, Tố Hữu, Hà Đông, Hà Nội</li>
                            <li>(+84) 858 - 721 - 592</li>
                            <li>minhtq@sutralab.com</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-white/5 text-center text-sm text-slate-500">
                    © {new Date().getFullYear()} Sutra Lab. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
