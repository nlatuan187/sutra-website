'use client';

import React from 'react';
import { Camera, Shirt, Palette, Layers } from 'lucide-react';
import { ProductPageTemplate } from '@/components/shared/ProductPageTemplate';

export default function AIFashionPage() {
    return (
        <ProductPageTemplate
            title="AI Fashion"
            tagline="Dây Chuyền Sáng Tạo Hình Ảnh Thời Trang"
            description="Mở ra kỷ nguyên mới của hiệu suất sáng tạo. Từ bản phác thảo đến hình ảnh quảng cáo hoàn chỉnh chỉ trong vài giây, không cần studio hay người mẫu thực."
            gradient="from-rose-400 to-orange-500"
            heroImageLabel="AI Fashion - Virtual Studio Interface"
            painPoints={{
                title: "Gánh nặng sản xuất hình ảnh",
                items: [
                    "Chi phí khổng lồ cho studio, người mẫu, hậu kỳ (150tr - 1.5 tỷ/chiến dịch)",
                    "Mất 3-6 tháng để đưa ý tưởng ra thị trường (Time-to-market)",
                    "Tỷ lệ hoàn hàng cao (15-25%) do hình ảnh thiếu chân thực/cá nhân hóa",
                    "Nội dung quảng cáo nhàm chán, thiếu sự đa dạng"
                ]
            }}
            benefits={[
                { stat: "90%", label: "Giảm chi phí sản xuất" },
                { stat: "24h", label: "Ra mắt BST mới" },
                { stat: "1:1", label: "Cá nhân hóa trải nghiệm" }
            ]}
            features={[
                {
                    title: "AI Photoshoot (Studio Ảo)",
                    description: "Nhà máy tạo ảnh không giới hạn. Sao chép người mẫu ảo, giữ nguyên khuôn mặt và dáng sản phẩm với độ chính xác >98%. Thay đổi bối cảnh lifestyle tùy ý.",
                    icon: Camera
                },
                {
                    title: "Virtual Try-On (Thử Đồ Ảo)",
                    description: "Trợ lý bán hàng cá nhân 1:1. Cho phép khách hàng ướm thử sản phẩm ngay trên ảnh của chính họ hoặc người mẫu ảo có số đo tương đồng.",
                    icon: Shirt
                },
                {
                    title: "Sketch to Real (2D - 3D)",
                    description: "Chuyển hóa bản phác thảo chì (sketch) thành hình ảnh người mẫu mặc đồ hoàn chỉnh. Test thị trường ngay khi chưa sản xuất mẫu thật.",
                    icon: Palette
                },
                {
                    title: "Biến Thể Vô Hạn",
                    description: "Tạo hàng ngàn phiên bản quảng cáo khác nhau cho cùng một sản phẩm để A/B testing và cá nhân hóa cho từng nhóm khách hàng.",
                    icon: Layers
                }
            ]}
        />
    );
}
