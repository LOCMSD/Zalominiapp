import React from "react";
import { Box, Text, Swiper } from "zmp-ui";

const CompanyProfilesSection = () => {
  // 1. DỮ LIỆU ĐỘI NGŨ CHUYÊN GIA
  const experts = [
    {
      id: 1,
      name: "Lê Đình Quang",
      role: "Chuyên gia Marketing",
      desc: "Anh là người có đam mê kỳ lạ với Facebook. Anh bắt đầu thích quảng cáo từ những năm 2010. Từ một sở thích rồi anh lại trở thành một chuyên gia về facebook Marketing.",
      image: "https://azmedia.com.vn/wp-content/uploads/2021/03/a-Quang-e1615439222236.jpg"
    },
    {
      id: 2,
      name: "Nguyễn Thành Trực",
      role: "Chuyên gia tư vấn",
      desc: "Hơn 8 năm kinh nghiệm trong tư vấn chiến lược doanh nghiệp, đào tạo Marketing online, bán hàng Facebook và huấn luyện NLP.",
      image: "https://azmedia.com.vn/wp-content/uploads/2021/03/chuyen-gia-nguyen-thanh-truc-300x300.jpg"
    },
    {
      id: 3,
      name: "Phạm Quyết Thắng",
      role: "Chuyên gia Sales",
      desc: "Hơn 20 năm kinh nghiệm trong lĩnh vực Sales. Anh có đủ bí quyết để tạo mối quan hệ với bất cứ đối tượng nào và biến họ trở thành khách hàng.",
      image: "https://azmedia.com.vn/wp-content/uploads/2019/08/Thắng-11-1.jpg"
    }
  ];

  // 2. DỮ LIỆU CAM KẾT 
  const commitments = [
    {
      id: 1,
      title: "Học được là làm được",
      desc: "Chương trình học theo sát thực tế, chú trọng thực hành, cầm tay chỉ việc hơn là lý thuyết suôn. Học viên sẽ được thực tập trên dự án của chính doanh nghiệp.",
      image: "https://azmedia.com.vn/wp-content/uploads/2019/07/moi-quan-he-hop-tac.jpg"
    },
    {
      id: 2,
      title: "Tận tâm & Trách nhiệm",
      desc: "Đội ngũ chuyên gia giàu kinh nghiệm và lòng nhiệt huyết sẽ cố gắng hết sức để mang đến kết quả tốt nhất cho doanh nghiệp của bạn.",
      image: "https://azmedia.com.vn/wp-content/uploads/2019/07/tao-ra-loi-nhuan.jpg"
    },
    {
      id: 3,
      title: "Hợp tác lâu dài",
      desc: "Chúng tôi cam kết đồng hành lâu dài với doanh nghiệp, cùng doanh nghiệp khắc phục các khó khăn cũng như cập nhật những công nghệ mới nhất.",
      image: "https://azmedia.com.vn/wp-content/uploads/2019/07/ho-tro-tron-doi.jpg"
    }
  ];

  // 3. DỮ LIỆU ĐỐI TÁC 
  const partners = [
    { id: 1, image: "https://azmedia.com.vn/wp-content/uploads/2019/07/kisspng-toyota-avensis-car-toyota-fj-cruiser-logo-toyota-5abc5d032a5004.2331308715222940191733-300x209.png" },
    { id: 2, image: "https://azmedia.com.vn/wp-content/uploads/2019/07/kisspng-toyota-avensis-car-toyota-fj-cruiser-logo-toyota-5abc5d032a5004.2331308715222940191733-300x209.png" },
    { id: 3, image: "https://azmedia.com.vn/wp-content/uploads/2019/08/Vinhomes-Central-Park-logo.png" },
    { id: 4, image: "https://azmedia.com.vn/wp-content/uploads/2019/08/da-nang.png" },
    { id: 5, image: "https://azmedia.com.vn/wp-content/uploads/2019/08/logo-home-300x210.png" },
    { id: 6, image: "https://azmedia.com.vn/wp-content/uploads/2019/08/hitec-300x170.png" }
  ];

  return (
    <Box className="pb-8 mt-2 overflow-hidden">
      
      {/* --- KHỐI CHUYÊN GIA --- */}
      <Box className="px-4 py-8 bg-white mb-2">
        <Text size="xLarge" bold className="text-center text-orange-500 mb-6 uppercase">
          Các chuyên gia của AZ MEDIA
        </Text>
        <Swiper autoplay duration={4500} loop dots={true} className="pb-10">
          {experts.map((expert) => (
            <Swiper.Slide key={expert.id}>
              <Box className="flex flex-col items-center text-center px-4 w-full break-words">
                {/* Đã tăng từ w-24 h-24 lên w-32 h-32 để avatar chuyên gia to hơn */}
                <Box className="w-32 h-32 rounded-full bg-gray-200 border-4 border-orange-500 mb-4 overflow-hidden shadow-md">
                   <img src={expert.image} alt={expert.name} className="w-full h-full object-cover" />
                </Box>
                <Text size="large" bold className="text-gray-800 mb-1">{expert.name}</Text>
                <Text size="small" bold className="text-orange-500 mb-3">{expert.role}</Text>
                <Text size="small" className="text-gray-600 leading-relaxed whitespace-normal break-words w-full">
                  {expert.desc}
                </Text>
              </Box>
            </Swiper.Slide>
          ))}
        </Swiper>
      </Box>

      {/* --- KHỐI CAM KẾT --- */}
      <Box className="px-4 py-8 bg-orange-50 mb-2">
        <Text size="xLarge" bold className="text-center text-orange-600 mb-6 uppercase">
          Chúng tôi cam kết với bạn
        </Text>
        <Swiper autoplay duration={4000} loop dots={true} className="pb-10">
          {commitments.map((commit) => (
            <Swiper.Slide key={commit.id}>
              <Box className="flex flex-col items-center text-center px-4 w-full break-words">
                {/* TĂNG KÍCH THƯỚC: Thay w-20 h-20 thành w-full h-40 để ảnh to chiếm hết chiều ngang */}
                <Box className="w-full h-40 mb-6 flex items-center justify-center">
                  <img src={commit.image} alt={commit.title} className="w-full h-full object-contain" />
                </Box>
                <Text size="large" bold className="text-gray-800 mb-3">{commit.title}</Text>
                <Text size="small" className="text-gray-600 leading-relaxed whitespace-normal break-words w-full">
                  {commit.desc}
                </Text>
              </Box>
            </Swiper.Slide>
          ))}
        </Swiper>
      </Box>

      {/* --- KHỐI ĐỐI TÁC --- */}
      <Box className="px-4 py-8 bg-white">
        <Text size="xLarge" bold className="text-center text-orange-500 mb-2 uppercase">
          Khách hàng & Đối tác
        </Text>
        <Text size="small" className="text-center text-gray-500 mb-6">
          Những người bạn chúng tôi đã đồng hành
        </Text>
        <Swiper autoplay duration={3500} loop dots={true} className="pb-10">
          {partners.map((partner) => (
            <Swiper.Slide key={partner.id}>
              <Box className="flex flex-col items-center text-center px-4 w-full break-words mx-2">
                {/* TĂNG KÍCH THƯỚC: Chuyển thành khối chữ nhật w-48 h-32 để phù hợp với các logo ngang như Toyota, Ford */}
                <Box className="w-48 h-32 bg-white flex items-center justify-center rounded-xl border border-gray-200 mb-4 p-3 shadow-sm">
                  <img src={partner.image} alt={partner.name} className="w-full h-full object-contain" />
                </Box>
                <Text size="large" bold className="text-blue-700 mb-2 whitespace-normal break-words w-full">
                  {partner.name}
                </Text>
              </Box>
            </Swiper.Slide>
          ))}
        </Swiper>
      </Box>

    </Box>
  );
};

export default CompanyProfilesSection;