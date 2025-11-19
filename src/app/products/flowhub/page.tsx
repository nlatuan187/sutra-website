'use client';

import React from 'react';
import { Database, MessageSquare, CheckSquare, FileText } from 'lucide-react';
import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate';

export default function FlowhubPage() {
    return (
        <ProductPageTemplate
            title="Flowhub"
            tagline="Hệ Điều Hành Vận Hành Doanh Nghiệp"
            description="Số hóa tri thức và tự động hóa quy trình nghiệp vụ. Biến tri thức tĩnh thành tài sản động, giúp nhân viên truy xuất thông tin tức thì."
            gradient="from-emerald-400 to-teal-600"
            heroImageLabel="Flowhub - Knowledge Base & Chatbot"
            painPoints={{
                title: "Lãng phí nguồn lực vận hành",
                items: [
                    "Mất 5-7 tiếng/ngày để tìm kiếm thông tin và quy trình",
                    "Lãng phí 30 triệu/tháng cho nhân sự vận hành thủ công",
                    "Tỷ lệ sai sót nghiệp vụ 10-15% do quên quy trình",
                    "Quản lý rời rạc, thông tin bị phân mảnh"
                ]
            }}
            benefits={[
                { stat: "5h", label: "Tiết kiệm mỗi ngày" },
                { stat: "3", label: "Nhân sự được giảm tải" },
                { stat: "20%", label: "Tăng tốc độ phản hồi" }
            ]}
            features={[
                {
                    title: "Cổng Nạp Tri Thức Đa Dạng",
                    description: "Hệ thống tự động đọc và hiểu tài liệu PDF, Word, Excel, Google Sheet. Biến toàn bộ tài liệu tĩnh thành cơ sở dữ liệu có thể truy vấn.",
                    icon: Database
                },
                {
                    title: "Trợ Lý Chatbot Thông Minh",
                    description: "Nhân viên hỏi đáp quy trình, mã lỗi, tồn kho bằng ngôn ngữ tự nhiên ngay trên giao diện chat quen thuộc. Loại bỏ phỏng đoán sai.",
                    icon: MessageSquare
                },
                {
                    title: "Tự Động Hóa Checklist",
                    description: "Tự động tạo checklist công việc từ quy trình chuẩn. Đảm bảo nhân viên tuân thủ 100% các bước thực hiện, giảm thiểu sai sót.",
                    icon: CheckSquare
                },
                {
                    title: "Trích Xuất Dữ Liệu",
                    description: "Tự động trích xuất thông tin quan trọng từ hợp đồng, hóa đơn, báo cáo và cập nhật vào hệ thống quản lý trung tâm.",
                    icon: FileText
                }
            ]}
        />
    );
}
