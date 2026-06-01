import React from "react";
import { Box, Text } from "zmp-ui";

const ProcessSection = () => {
  // Dữ liệu 6 bước quy trình lấy từ tài liệu
  const steps = [
    "Phân tích sản phẩm, dịch vụ và thị trường của doanh nghiệp", 
    "Xây dựng các kênh Online cho sản phẩm của doanh nghiệp", 
    "Chạy quảng cáo trên các kênh Online để mang lại doanh thu", 
    "Tiến hành nghiệm thu, cải tiến để tối ưu dữ liệu, hệ thống kênh.", 
    "Tiếp tục xây dựng, hoàn thiện các kênh Online để hiệu quả hơn", 
    "Phát triển thương hiệu lâu dài cho doanh nghiệp" 
  ];

  return (
    <Box className="px-4 py-8 bg-white mt-2">
      {/* Tiêu đề chính */}
      <Text size="large" bold className="text-center text-orange-500 mb-2">
        Thiết lập hệ thống Marketing Online
      </Text>
      
      {/* Mô tả phụ */}
      <Text size="small" className="text-center text-gray-600 mb-8 px-2">
        Chúng tôi gợi ý quy trình làm việc chuẩn để cùng với bạn thiết lập hệ thống kinh doanh Online cho sản phẩm và dịch vụ của bạn[cite: 29].
      </Text>

      {/* Giao diện Timeline */}
      <Box className="relative ml-4 border-l-2 border-orange-200">
        {steps.map((step, index) => (
          <Box key={index} className="mb-6 ml-6 relative">
            
            {/* Vòng tròn đánh số thứ tự */}
            <Box className="absolute -left-10 top-0 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center border-4 border-white shadow-sm">
              <Text size="small" bold className="text-white">
                {index + 1}
              </Text>
            </Box>
            
            {/* Khối chứa nội dung từng bước */}
            <Box className="bg-orange-50 p-3 rounded-lg shadow-sm border border-orange-100">
              <Text size="small" className="text-gray-700 font-medium">
                {step}
              </Text>
            </Box>
            
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default ProcessSection;