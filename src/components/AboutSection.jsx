import React from "react";
import { Box, Text, Icon } from "zmp-ui";

const AboutSection = () => {
  const painPoints = [
    {
      id: 1,
      title: "Bạn có sản phẩm tốt?",
      content: "Nhưng chưa có kinh nghiệm hay vốn? Bạn chọn khởi nghiệp kinh doanh online nhưng chưa hài lòng với doanh thu và muốn mở rộng trên internet?",
      icon: "zi-star",
      color: "text-orange-500",
      bgIcon: "bg-orange-100",
    },
    {
      id: 2,
      title: "Bạn không biết bắt đầu từ đâu?",
      content: "Tham khảo tài liệu trên mạng lại càng hỗn loạn hơn. Đến với chúng tôi, bạn sẽ được thiết lập hệ thống từ A-Z để mang lại lợi nhuận tối đa.",
      icon: "zi-search",
      color: "text-blue-500",
      bgIcon: "bg-blue-100",
    },
    {
      id: 3,
      title: "Bạn lo lắng về ngân sách?",
      content: "Thiếu kiến thức Marketing Online sẽ làm lãng phí ngân sách vô ích. Chúng tôi cam kết giúp bạn có lợi nhuận trong thời gian cộng tác.",
      icon: "zi-shield",
      color: "text-green-500",
      bgIcon: "bg-green-100",
    }
  ];

  return (
    <Box className="px-4 py-6 bg-white mt-2">
      <Text size="xLarge" bold className="text-center text-gray-800 mb-2">
        Tìm hiểu về AZ Media
      </Text>
      <Text size="small" className="text-center text-gray-500 mb-6">
        Giải pháp tăng doanh số cho mọi doanh nghiệp Việt
      </Text>

      <Box className="flex flex-col gap-4">
        {painPoints.map((item) => (
          <Box 
            key={item.id} 
            className="p-4 rounded-xl border border-gray-100 shadow-sm bg-gray-50 flex flex-row gap-4 items-start"
          >
            {/* Cột chứa Icon */}
            <Box className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${item.bgIcon}`}>
              <Icon icon={item.icon} className={`text-2xl ${item.color}`} />
            </Box>
            
            {/* Cột chứa Nội dung */}
            <Box className="flex-1">
              <Text bold className="text-gray-800 mb-1">
                {item.title}
              </Text>
              <Text size="small" className="text-gray-600 leading-snug">
                {item.content}
              </Text>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default AboutSection;