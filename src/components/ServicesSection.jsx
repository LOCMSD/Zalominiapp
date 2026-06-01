import React from "react";
import { Box, Text, Grid, Icon, useNavigate } from "zmp-ui";

const ServicesSection = () => {
  // Hook useNavigate của ZMP dùng để chuyển trang
  const navigate = useNavigate();

  // Dữ liệu 6 dịch vụ cung ứng
  const services = [
    { id: 1, name: "Thiết kế website", icon: "zi-poll", color: "text-blue-500", path: "/dich-vu/web" },
    { id: 2, name: "Video Quảng cáo", icon: "zi-video", color: "text-purple-500", path: "/dich-vu/video" },
    { id: 3, name: "Quảng cáo facebook", icon: "zi-chat", color: "text-blue-600", path: "/dich-vu/facebook" },
    { id: 4, name: "Quảng cáo Google", icon: "zi-search", color: "text-red-500", path: "/dich-vu/google" },
    { id: 5, name: "Viết bài content", icon: "zi-edit-text", color: "text-yellow-500", path: "/dich-vu/content" },
    { id: 6, name: "SEO từ khóa", icon: "zi-list-1", color: "text-green-500", path: "/dich-vu/seo" }
  ];

  return (
    <Box className="px-4 py-8 bg-white mt-2">
      <Text size="xLarge" bold className="text-center text-orange-500 mb-6 uppercase">
        Dịch vụ cung ứng
      </Text>

      {/* Dàn trang dạng Lưới 2 cột */}
      <Grid columnCount={2} space={4}>
        {services.map((service) => (
          <Box
            key={service.id}
            className="p-4 bg-gray-50 rounded-xl flex flex-col items-center justify-center text-center shadow-sm border border-gray-100 active:bg-orange-100 transition-colors"
            onClick={() => {
              // Lệnh này sẽ chuyển hướng sang trang chi tiết khi bạn tạo xong các trang đó
              // navigate(service.path);
              console.log(`Đang yêu cầu chuyển đến trang: ${service.name}`);
            }}
          >
            {/* Vòng tròn chứa Icon */}
            <Box className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-3 shadow-sm">
              <Icon icon={service.icon} className={`text-2xl ${service.color}`} />
            </Box>
            
            {/* Tên dịch vụ (Đã fix lỗi tràn chữ) */}
            <Text size="small" bold className="text-gray-700 break-words w-full whitespace-normal">
              {service.name}
            </Text>
          </Box>
        ))}
      </Grid>
    </Box>
  );
};

export default ServicesSection;