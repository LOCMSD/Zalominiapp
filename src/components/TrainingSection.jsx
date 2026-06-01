import React from "react";
import { Box, Text, Icon, List, useNavigate } from "zmp-ui";

const TrainingSection = () => {
  const navigate = useNavigate();

  // Dữ liệu 5 khóa học của AZ Media
  const courses = [
    { id: 1, name: "Huấn luyện trải nghiệm miễn phí", icon: "zi-star", color: "text-green-500", path: "/dao-tao/mien-phi" },
    { id: 2, name: "Huấn luyện khởi nghiệp Online", icon: "zi-rocket", color: "text-blue-500", path: "/dao-tao/khoi-nghiep" },
    { id: 3, name: "Huấn luyện nâng cao", icon: "zi-trend-up", color: "text-red-500", path: "/dao-tao/nang-cao" },
    { id: 4, name: "Đào tạo phòng Marketing doanh nghiệp", icon: "zi-group", color: "text-purple-500", path: "/dao-tao/doanh-nghiep" },
    { id: 5, name: "Lớp chụp ảnh quảng cáo", icon: "zi-camera", color: "text-orange-500", path: "/dao-tao/chup-anh" },
  ];

  return (
    <Box className="px-4 py-8 bg-white mt-2">
      <Text size="xLarge" bold className="text-center text-orange-500 mb-3 uppercase">
        Đào Tạo Marketing
      </Text>

      {/* Phần giới thiệu phương pháp dạy */}
      <Text size="small" className="text-gray-600 mb-6 text-center whitespace-normal break-words leading-relaxed px-2">
        Đội ngũ giảng viên là những chuyên gia ưu tú đã từng có kinh nghiệm thực chiến. Học viên sẽ được tương tác cầm tay chỉ việc để tự xây dựng hệ thống bán hàng online.
      </Text>

      {/* Danh sách các khóa học (Có thể Click) */}
      <Box className="bg-gray-50 rounded-xl overflow-hidden border border-gray-100 shadow-sm">
        <List>
          {courses.map((course) => (
            <List.Item
              key={course.id}
              title={course.name}
              prefix={<Icon icon={course.icon} className={`${course.color} text-xl`} />}
              suffix={<Icon icon="zi-chevron-right" className="text-gray-400" />}
              onClick={() => {
                // Điều hướng sang trang khóa học tương ứng
                // navigate(course.path);
                console.log(`Đang yêu cầu chuyển đến: ${course.name}`);
              }}
              className="border-b border-gray-200 last:border-b-0 active:bg-orange-100 transition-colors"
            />
          ))}
        </List>
      </Box>
    </Box>
  );
};

export default TrainingSection;