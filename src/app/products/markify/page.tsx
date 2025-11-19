'use client';

import React from 'react';
import { Video, Share2, MessageCircle, BarChart } from 'lucide-react';
import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate';

export default function MarkifyPage() {
    return (
        <ProductPageTemplate
            title="Markify"
            tagline="Hệ Thống Tự Động Hóa Phòng Marketing"
            description="Thay thế hoàn toàn phòng Marketing truyền thống. Tự động hóa từ khâu lên ý tưởng, sản xuất nội dung đến đăng bài và tương tác khách hàng."
            gradient="from-cyan-400 to-blue-600"
            heroImageLabel="Markify Dashboard - Content Calendar"
            painPoints={{
                title: "Nỗi đau quy trình cũ",
                items: [
                    "Sửa kế hoạch nhiều lần, thiếu phối hợp nội bộ",
                    "Xử lý chậm, thủ công, cập nhật thị trường muộn",
                    "Tỷ lệ sai sót/đơn lỗi 12-18%",
                    "Chi phí nhân sự cao (~35 triệu/tháng cho team cơ bản)"
                ]
            }}
            benefits={[
                { stat: "70%", label: "Tiết kiệm thời gian" },
                { stat: "20tr+", label: "Tiết kiệm chi phí/tháng" },
                { stat: "40%", label: "Tăng tương tác tự nhiên" }
            ]}
            features={[
                {
                    title: "Tạo Nội Dung Tự Động",
                    description: "Sản xuất video người nói (Talking Head) không cần quay. Tự động tạo kịch bản, lồng tiếng, và edit video HD, Shorts, Reels trong vài phút.",
                    icon: Video
                },
                {
                    title: "Đăng Bài Đa Nền Tảng",
                    description: "Lên lịch và tự động đăng tải nội dung lên Facebook, TikTok, YouTube, Instagram, X, Threads. Tối ưu giờ vàng để đạt reach cao nhất.",
                    icon: Share2
                },
                {
                    title: "Tương Tác 24/7",
                    description: "Tự động trả lời bình luận, inbox khách hàng theo kịch bản hoặc AI học từ dữ liệu cũ. Giữ chân khách hàng và tăng tỷ lệ chuyển đổi.",
                    icon: MessageCircle
                },
                {
                    title: "Quản Lý & Báo Cáo",
                    description: "Theo dõi hiệu quả chiến dịch realtime. Kiểm soát ngân sách và tự động điều chỉnh kế hoạch dựa trên dữ liệu phân tích.",
                    icon: BarChart
                }
            ]}
        />
    );
}
