import React from "react";
import { Box, Text, Icon, Button } from "zmp-ui";

const TrainingTab = () => {
  // Dữ liệu 5 khóa học từ tài liệu của AZ Media
  const courses = [
    { id: 1, name: "Huấn luyện trải nghiệm miễn phí", icon: "zi-star", color: "text-green-500" },
    { id: 2, name: "Huấn luyện khởi nghiệp Online", icon: "zi-send", color: "text-blue-500" },
    { id: 3, name: "Huấn luyện nâng cao", icon: "zi-poll", color: "text-red-500" },
    { id: 4, name: "Đào tạo phòng Marketing doanh nghiệp", icon: "zi-group", color: "text-purple-500" },
    { id: 5, name: "Lớp chụp ảnh quảng cáo", icon: "zi-camera", color: "text-orange-500" }
  ];

  return (
    <Box className="pb-8 bg-gray-50 h-full">
      {/* --- BANNER KHÓA HỌC --- */}
      <Box className="w-full bg-white shadow-sm">
        {/* Tạm dùng ảnh banner minh họa, bạn thay bằng link banner khóa học thực tế nhé */}
        <img
          src="https://azmedia.com.vn/wp-content/uploads/2021/04/Banner-01.png" 
          alt="Khóa học Marketing Online"
          className="w-full h-auto object-cover"
        />
      </Box>

      {/* --- GIỚI THIỆU PHƯƠNG PHÁP DẠY --- */}
      <Box className="p-4 bg-white mb-2 shadow-sm">
        <Text size="large" bold className="text-orange-600 mb-3 uppercase text-center">
          Trang bị kiến thức Marketing
        </Text>
        <Text size="small" className="text-gray-600 mb-3 leading-relaxed whitespace-normal break-words">
          Đội ngũ giảng viên là những chuyên gia ưu tú đã từng có kinh nghiệm thực chiến trong ngành marketing online sẽ luôn sát cánh, tận tình với từng học viên.
        </Text>
        <Text size="small" className="text-gray-600 mb-4 leading-relaxed whitespace-normal break-words">
          Học viên sẽ được truyền đạt kiến thức một cách sinh động, dễ hiểu nhất và tương tác <span className="font-bold text-orange-500">cầm tay chỉ việc</span> để có thể vừa học, vừa hành.
        </Text>
        
        {/* 3 Tiêu chí cam kết */}
        <Box className="flex flex-row gap-2 mt-2">
           <Box className="flex-1 bg-orange-50 text-orange-600 p-2 text-center rounded-lg border border-orange-100 flex flex-col items-center justify-center">
             <Icon icon="zi-check-circle-solid" className="mb-1" />
             <Text size="xxSmall" bold>Cầm tay chỉ việc</Text>
           </Box>
           <Box className="flex-1 bg-orange-50 text-orange-600 p-2 text-center rounded-lg border border-orange-100 flex flex-col items-center justify-center">
             <Icon icon="zi-clock-2-solid" className="mb-1" />
             <Text size="xxSmall" bold>Hỗ trợ lâu dài</Text>
           </Box>
           <Box className="flex-1 bg-orange-50 text-orange-600 p-2 text-center rounded-lg border border-orange-100 flex flex-col items-center justify-center">
             <Icon icon="zi-star-solid" className="mb-1" />
             <Text size="xxSmall" bold>Học được - Làm được</Text>
           </Box>
        </Box>
      </Box>

      {/* --- DANH SÁCH KHÓA HỌC --- */}
      <Box className="p-4 bg-white shadow-sm mt-2">
        <Text size="large" bold className="text-gray-800 mb-4 uppercase text-center border-b border-gray-100 pb-3">
          Các khóa học hiện tại
        </Text>
        
        <Box className="flex flex-col gap-3">
          {courses.map((course) => (
            <Box 
              key={course.id} 
              className="flex items-center p-3 border border-gray-100 rounded-xl bg-white shadow-sm active:bg-orange-50 transition-colors"
            >
              <Box className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mr-3 flex-shrink-0">
                <Icon icon={course.icon} className={`text-2xl ${course.color}`} />
              </Box>
              <Box className="flex-1">
                <Text bold className="text-gray-800 whitespace-normal break-words leading-tight">{course.name}</Text>
                <Text size="xSmall" className="text-blue-500 mt-1 font-medium">Xem chi tiết khóa học</Text>
              </Box>
              <Icon icon="zi-chevron-right" className="text-gray-400" />
            </Box>
          ))}
        </Box>

        <Button className="w-full bg-orange-500 text-white font-bold py-2 rounded-full shadow-md mt-6 active:bg-orange-600">
          Nhận tư vấn khóa học
        </Button>
      </Box>
    </Box>
  );
};

export default TrainingTab;