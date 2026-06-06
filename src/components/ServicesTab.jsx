import React from "react";
import { Box, Text, Icon, Button, useNavigate } from "zmp-ui";

const ServicesTab = () => {
  const navigate = useNavigate();

  // ĐÃ BỔ SUNG ĐẦY ĐỦ 6 DỊCH VỤ VÀ ĐƯỜNG DẪN TĨNH
  const specificServices = [
    { 
      id: 1, 
      title: "Thiết kế website", 
      desc: "Website là mặt tiền, trụ sở Online của doanh nghiệp trên Internet...", 
      icon: "zi-poll", 
      color: "text-blue-500", 
      bg: "bg-blue-50",
      path: "/service-web-design" // Đường dẫn của trang 1
    },
    { 
      id: 2, 
      title: "Quảng cáo Facebook", 
      desc: "Facebook là mạng xã hội mạnh nhất hiện nay tại thị trường Việt Nam tiếp thị sản phẩm hiệu quả cao. Dịch vụ Facebook của AZMEDIA bao gồm chăm sóc Fanpage, chạy quảng cáo.", 
      icon: "zi-chat", 
      color: "text-blue-600", 
      bg: "bg-blue-100",
      path: "/service-facebook" // Đường dẫn dự kiến của trang 2
    },
    { 
      id: 3, 
      title: "Quảng cáo Google", 
      desc: "Google Ads là mạng lưới quảng cáo tìm kiếm, quảng cáo banner, Remarketing hiệu quả nhất hiện nay. AZMEDIA đưa ra giải pháp, kế hoạch, triển khai và tối ưu gói quảng cáo.", 
      icon: "zi-search", 
      color: "text-red-500", 
      bg: "bg-red-50",
      path: "/service-google" // Đường dẫn dự kiến của trang 3
    },
    { 
      id: 4, 
      title: "Viết bài content", 
      desc: "Nội dung là phương tiện để truyền tải thông điệp của sản phẩm và cũng là để thu hút khách hàng. AZMEDIA sáng tạo nội dung chuẩn SEO website, nội dung Facebook và nội dung bán hàng.", 
      icon: "zi-edit-text", 
      color: "text-yellow-600", 
      bg: "bg-yellow-50",
      path: "/service-content" // Đường dẫn dự kiến của trang 4
    },
    { 
      id: 5, 
      title: "SEO từ khóa", 
      desc: "90% khách hàng khi có nhu cầu mua sản phẩm để tra cứu trên trang tìm kiếm. Do đó, nếu từ khóa của bạn xuất hiện trên top bộ máy tìm kiếm thì bạn đã có sẵn nguồn khách hàng thụ động.", 
      icon: "zi-list-1", 
      color: "text-green-500", 
      bg: "bg-green-50",
      path: "/service-seo" // Đường dẫn dự kiến của trang 5
    },
    { 
      id: 6, 
      title: "Video quảng cáo", 
      desc: "Video quảng cáo là cách trình bày sản phẩm sinh động nhất, được ưa thích nhất hiện nay. Đến với AZMEDIA, sản phẩm của bạn sẽ được biên tập video chuyên nghiệp, sẵn sàng để PR.", 
      icon: "zi-video", 
      color: "text-purple-500", 
      bg: "bg-purple-50",
      path: "/service-video" // Đường dẫn dự kiến của trang 6
    }
  ];

  const reasons = [
    { title: "Chuyên môn sâu trong lĩnh vực", desc: "Đây là điều kiện cần để có thể vận hành một chiến dịch Marketing lớn hoặc để phát triển một thương hiệu trên chặng đường dài. Chuyên môn càng vững thì việc sử dụng ngân sách sẽ càng hiệu quả và tiết kiệm." },
    { title: "Am hiểu Marketing chiến lược", desc: "Một chiến dịch Digital Marketing sẽ cần phối hợp nhiều kênh truyền thông và nhiều plan để xúc tiến, kết hợp song song với chiến lược làm thương hiệu. Điều này đòi hỏi người thực hiện phải hiểu rõ về Marketing chiến lược." },
    { title: "Vận hành tốt đội ngũ Marketing", desc: "Bao gồm phân công, phối hợp, giám sát, thúc đẩy and đào tạo đội ngũ Marketing trong doanh nghiệp để cùng đạt được mục tiêu đề ra, đảm bảo chiến dịch Marketing và xây dựng thương hiệu thành công." }
  ];

  const processSteps = [
    { num: "1", title: "Tiếp nhận thông tin", desc: "Đầu tiên chúng tôi nhận thông tin đầy đủ của khách hàng về sản phẩm, thương hiệu, thị trường, doanh nghiệp." },
    { num: "2", title: "Chuyên gia tư vấn", desc: "Phân tích sản phẩm và thương hiệu, thị trường của bạn với góc độ chuyên gia để chọn giải pháp phù hợp nhất." },
    { num: "3", title: "Đưa ra giải pháp", desc: "Trao đổi, đưa ra nhiều phương án để bạn lựa chọn giải pháp tối ưu hiệu quả và phù hợp ngân sách." },
    { num: "4", title: "Tiến hành & Tối ưu", desc: "Triển khai dự án với kế hoạch đặt ra. Nghiệm thu sau khi có kết quả và cải tiến, hoàn thiện để có tỷ lệ chuyển đổi cao hơn." }
  ];

  return (
    <Box className="pb-8">
      {/* --- PHẦN 1: GIỚI THIỆU TỔNG QUAN --- */}
      <Box className="px-4 py-8 bg-white border-b border-gray-100">
        <Text size="xLarge" bold className="text-orange-600 mb-3 leading-snug">
          Bạn hiểu sức mạnh của kinh doanh Online nhưng bạn chẳng biết bắt đầu từ đâu?
        </Text>
        <Text size="small" className="text-gray-600 mb-4 whitespace-normal break-words leading-relaxed">
          Khởi nghiệp hay phát triển kinh doanh trong thời đại ngày nay không thể bỏ qua sức mạnh công nghệ, nhất là công nghệ Marketing Online. Tìm kiếm tư duy đột phá để khởi nghiệp đòi hỏi tính chuyên môn quá sâu nên rất nhiều doanh nghiệp đã thất bại.
        </Text>
        <Box className="p-4 bg-orange-50 rounded-xl border border-orange-100">
          <Text size="small" className="text-orange-800 italic text-center whitespace-normal break-words">
            "Vì đã có AZ Media, với phương châm 'Lắng nghe để thấu hiểu, hạnh phúc để thành công', chúng tôi luôn sẵn sàng để dẫn dắt bạn đến với thành công, biến từ những ý tưởng của bạn thành một cơ nghiệp."
          </Text>
        </Box>
      </Box>

      {/* --- PHẦN 2: GÓI DỊCH VỤ MARKETING ONLINE --- */}
      <Box className="px-4 py-8 bg-gray-50">
        <Text size="xLarge" bold className="text-center text-gray-800 mb-2 uppercase">
          Gói dịch vụ Marketing Online
        </Text>
        <Text size="small" className="text-center text-gray-500 mb-6">
          Các khóa đào tạo đều được các chuyên gia hướng dẫn kết hợp với thực hành, làm được ngay trên lớp
        </Text>
        
        <Box className="flex flex-col gap-4">
          {specificServices.map((service) => (
            <Box key={service.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <Box className="flex items-center gap-3 mb-2">
                <Box className={`w-10 h-10 rounded-full flex items-center justify-center ${service.bg}`}>
                  <Icon icon={service.icon} className={service.color} />
                </Box>
                <Text size="large" bold className="text-gray-800">{service.title}</Text>
              </Box>
              <Text size="small" className="text-gray-600 mb-3 whitespace-normal break-words leading-relaxed">
                {service.desc}
              </Text>
              
              {/* ĐÃ SỬA LẠI SỰ KIỆN ONCLICK ĐỂ DÙNG ĐƯỜNG DẪN TĨNH */}
              <Button 
                size="small" 
                variant="secondary" 
                className="w-full text-orange-600 border-orange-200 bg-orange-50 font-bold active:bg-orange-100"
                onClick={() => {
                  if (service.path) {
                    navigate(service.path);
                  }
                }}
              >
                Tìm hiểu tại đây
              </Button>
            </Box>
          ))}
        </Box>
      </Box>

      {/* --- PHẦN 3: LÝ DO CHỌN AZMEDIA --- */}
      <Box className="px-4 py-8 bg-white">
        <Text size="xLarge" bold className="text-center text-orange-500 mb-2 uppercase">
          Vì sao bạn nên chọn AZMEDIA?
        </Text>
        <Text size="small" className="text-center text-gray-500 mb-6 px-2 whitespace-normal break-words">
          AZMEDIA sở hữu các chuyên gia Marketing Online có thể đảm bảo các tiêu chuẩn sau đây
        </Text>
        
        <Box className="flex flex-col gap-4">
          {reasons.map((reason, index) => (
            <Box key={index} className="flex gap-4">
              <Icon icon="zi-check-circle-solid" className="text-green-500 text-2xl mt-1 flex-shrink-0" />
              <Box>
                <Text bold className="text-gray-800 mb-1">{reason.title}</Text>
                <Text size="small" className="text-gray-600 whitespace-normal break-words leading-relaxed">
                  {reason.desc}
                </Text>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* --- PHẦN 4: QUY TRÌNH HỖ TRỢ --- */}
      <Box className="px-4 py-8 bg-gray-50">
        <Text size="xLarge" bold className="text-center text-gray-800 mb-2 uppercase">
          Quy trình hỗ trợ của AZMEDIA
        </Text>
        <Text size="small" className="text-center text-orange-600 font-medium mb-8 px-2 whitespace-normal break-words">
          Đừng chỉ biết sử dụng các công cụ Marketing, hãy biết dùng chiến lược cho Marketing
        </Text>

        <Box className="flex flex-col gap-5 relative before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
          {processSteps.map((step, index) => (
            <Box key={index} className="relative flex items-start justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <Box className="flex items-center justify-center w-12 h-12 rounded-full border border-white bg-blue-500 text-slate-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 font-bold text-lg">
                {step.num}
              </Box>
              <Box className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-slate-200 bg-white shadow-sm">
                <Text bold className="text-blue-600 mb-1">{step.title}</Text>
                <Text size="small" className="text-slate-600 whitespace-normal break-words leading-relaxed">
                  {step.desc}
                </Text>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* --- PHẦN 5: KÊU GỌI HÀNH ĐỘNG --- */}
      <Box className="p-6 bg-blue-600 text-center rounded-t-3xl mt-4">
        <Text size="large" bold className="text-white mb-4 whitespace-normal break-words">
          Đăng ký để được tư vấn chiến lược Marketing tổng thể
        </Text>
        <Button className="w-full bg-white text-blue-700 font-bold py-2 rounded-full shadow-md active:bg-gray-100">
          Đăng ký ngay
        </Button>
      </Box>
    </Box>
  );
};

export default ServicesTab;