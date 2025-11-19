'use client';

import React from 'react';
import { Brain, Calendar, MessageSquare, Shield } from 'lucide-react';
import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate';

export default function ExecumatePage() {
    return (
        <ProductPageTemplate
            title="Execumate"
            tagline="Trợ Lý Điều Hành AI - CEO Clone"
            description="Lấy lại thời gian, làm chủ chiến lược. Giải phóng lãnh đạo khỏi gánh nặng giao tiếp và quản lý sự vụ trên Zalo/Email."
            gradient="from-purple-400 to-pink-600"
            heroImageLabel="Execumate - Zalo Integration Dashboard"
            painPoints={{
                title: "Quá tải thông tin lãnh đạo",
                items: [
                    "Quá tải tin nhắn Zalo/Email, trôi thông tin quan trọng",
                    "73% thời gian bị lãng phí vào các tác vụ lặp lại",
                    "Nhân viên hỏi đi hỏi lại các vấn đề cũ (81%)",
                    "Quên lịch hẹn, bỏ sót to-do list do quản lý thủ công"
                ]
            }}
            benefits={[
                { stat: "5h", label: "Tiết kiệm mỗi ngày" },
                { stat: "93%", label: "Giảm tỷ lệ bỏ sót việc" },
                { stat: "0s", label: "Thời gian phản hồi nhân viên" }
            ]}
            features={[
                {
                    title: "Tự Động Hóa Tri Thức",
                    description: "Clone toàn bộ kiến thức của CEO. AI tự động trả lời câu hỏi của nhân viên, đề xuất tài liệu (Sales kit, Profile) chính xác từ kho dữ liệu.",
                    icon: Brain
                },
                {
                    title: "Quản Lý Công Việc & Lịch Trình",
                    description: "Tự động quét hội thoại để tạo To-do list. Nhận diện ý định họp để đề xuất lịch trống và gửi lời mời tự động.",
                    icon: Calendar
                },
                {
                    title: "Học Văn Phong Lãnh Đạo",
                    description: "AI học và bắt chước 100% văn phong của bạn. Hỗ trợ soạn thảo email, tin nhắn chỉ đạo dài từ vài gạch đầu dòng ngắn gọn.",
                    icon: MessageSquare
                },
                {
                    title: "Bảo Mật Tuyệt Đối",
                    description: "Mô hình Self-Hosting: Dữ liệu nằm trên hạ tầng của bạn. Cam kết mã hóa đầu-cuối (E2EE) và phân quyền chặt chẽ.",
                    icon: Shield
                }
            ]}
        />
    );
}
