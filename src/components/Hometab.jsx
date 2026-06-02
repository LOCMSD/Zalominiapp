import React from "react";
import { Box, Swiper, Text, Icon, Grid, useNavigate, List } from "zmp-ui";

const BannerSlider = () => {
  // Bạn thay thế các đường link này bằng link ảnh thật hoặc đường dẫn ảnh trong folder assets nhé
  const bannerImages = [
    "https://azmedia.com.vn/wp-content/uploads/2024/09/banner1-ledinhquang.jpg", // Ảnh minh họa Khóa học Marketing
    "https://azmedia.com.vn/wp-content/uploads/2025/06/Anh-bia-facebook-2-2048x758-1.png"  // Ảnh minh họa Hệ thống Online
  ];

  return (
    <Box className="w-full pb-4 bg-white">
      <Swiper 
        autoplay 
        duration={3000} // Tự động chuyển ảnh sau 3 giây
        loop 
        dots={true} // Hiển thị các dấu chấm tròn bên dưới
      >
        {bannerImages.map((image, index) => (
          <Swiper.Slide key={index}>
            <div className="w-full px-4 pt-4">
              <img
                src={image}
                alt={`AZ Media Banner ${index + 1}`}
                className="w-full h-auto object-cover rounded-xl shadow-sm"
                style={{ aspectRatio: "21/9" }} // Cố định tỷ lệ ảnh để không bị giật khung hình
              />
            </div>
          </Swiper.Slide>
        ))}
      </Swiper>
    </Box>
  );
};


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
        Chúng tôi gợi ý quy trình làm việc chuẩn để cùng với bạn thiết lập hệ thống kinh doanh Online cho sản phẩm và dịch vụ của bạn.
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


const SalesChannelsSection = () => {
  // 1. DỮ LIỆU ĐÃ ĐỔI TỪ ICON SANG LINK ẢNH (IMAGE)
  const channels = [
    {
      id: 1,
      title: "KÊNH BÁN HÀNG FACEBOOK",
      desc: "Tiếp cận hơn 60 triệu người dùng tại Việt Nam. Bạn có thể tạo fanpage và phát triển hoàn toàn miễn phí. Bạn luôn có sẵn lượt tương tác miễn phí từ bạn bè, chia sẻ qua các group.",
      image: "https://azmedia.com.vn/wp-content/uploads/2020/10/icon-facebook.jpg", 
      titleColor: "text-blue-600",
      borderColor: "border-blue-600"
    },
    {
      id: 2,
      title: "QUẢNG CÁO GOOGLE ADS",
      desc: "Trang web của bạn sẽ được hiển thị trên bộ máy tìm kiếm của Google. Sản phẩm của bạn sẽ tiếp cận với các khách hàng đang có nhu cầu nên tỷ lệ chốt là cao nhất.",
      image: "https://azmedia.com.vn/wp-content/uploads/2019/06/google-logo.png", 
      titleColor: "text-blue-600",
      borderColor: "border-blue-600"
    },
    {
      id: 3,
      title: "KÊNH THƯƠNG MẠI ĐIỆN TỬ",
      desc: "Hệ thống thương mại điện tử Việt Nam đang phát triển mạnh mẽ với hàng triệu đơn hàng mỗi ngày. Bạn có thể phát triển các gian hàng tự động trên các trang thương mại điện tử để tiếp cận khách hàng một cách hiệu quả nhất.",
      image: "https://azmedia.com.vn/wp-content/uploads/2019/06/Car-Coins-512.png", 
      titleColor: "text-blue-800",
      borderColor: "border-blue-800"
    },
    {
      id: 4,
      title: "KÊNH BÁN HÀNG ZALO",
      desc: "Zalo là mạng lưới chat và gọi điện online lớn nhất Việt Nam. Với chức năng tìm kiếm người dùng một cách thông minh, bạn có thể dùng zalo để tiếp cận khách hàng tiềm năng miễn phí.",
      image: "https://azmedia.com.vn/wp-content/uploads/2019/06/Zalo-bong-bong-chat-logo200.png", 
      titleColor: "text-blue-500",
      borderColor: "border-blue-500"
    },
    {
      id: 5,
      title: "KÊNH VIDEO YOUTUBE",
      desc: "20 triệu người Việt Nam theo dõi youtube mỗi ngày qua các thiết bị tivi, laptop, smartphone. Đây là kênh giúp minh họa sản phẩm, dịch vụ sinh động nhất, thuyết phục khách hàng tốt nhất.",
      image: "https://azmedia.com.vn/wp-content/uploads/2019/06/youtube-512.png", 
      titleColor: "text-red-600",
      borderColor: "border-red-600"
    }
  ];

  return (
    <Box className="py-8 bg-white mt-2 overflow-hidden">
      <Swiper 
        autoplay 
        duration={4000}
        loop 
        dots={true}
        className="pb-10"
      >
        {channels.map((channel) => (
          <Swiper.Slide key={channel.id}>
            
            {/* THÊM THUỘC TÍNH CHỐNG TRÀN CHỮ: w-full, px-4, break-words */}
            <Box className="flex flex-col items-center text-center px-4 w-full break-words">
              
              {/* KHỐI CHỨA ẢNH (Thay vì Icon) */}
              <Box className={`w-24 h-24 rounded-full border-[3px] border-dashed ${channel.borderColor} flex items-center justify-center mb-4 p-2 bg-white`}>
                <img 
                  src={channel.image} 
                  alt={channel.title}
                  className="w-full h-full object-contain rounded-full"
                />
              </Box>

              {/* TIÊU ĐỀ: Thêm whitespace-normal để ép xuống dòng nếu chữ quá to */}
              <Text size="large" bold className={`mb-3 ${channel.titleColor} whitespace-normal break-words w-full`}>
                {channel.title}
              </Text>

              {/* MÔ TẢ: Thêm whitespace-normal để văn bản dài tự động bẻ dòng gọn gàng */}
              <Text size="small" className="text-gray-600 leading-relaxed whitespace-normal break-words w-full">
                {channel.desc}
              </Text>
              
            </Box>
          </Swiper.Slide>
        ))}
      </Swiper>
    </Box>
  );
};


const ServicesSection = () => {
  // Hook useNavigate của ZMP dùng để chuyển trang
  const navigate = useNavigate();

  // Dữ liệu 6 dịch vụ cung ứng
  const services = [
    { id: 1, name: "Thiết kế website", icon: "zi-poll", color: "text-blue-500", path: "/service-web-design" },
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
              if (service.path) {
                navigate(service.path);
              }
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


// 2. COMPONENT CHÍNH ĐỂ GOM TẤT CẢ LẠI
const HomeTab = () => {
  return (
    <Box className="flex flex-col">
      <BannerSlider />
      <AboutSection />
      <ProcessSection />
      <SalesChannelsSection />
      <ServicesSection />
      <TrainingSection />
      <CompanyProfilesSection />
    </Box>
  );
};

// 3. EXPORT DEFAULT DUY NHẤT LÀ COMPONENT CHÍNH NÀY
export default HomeTab;