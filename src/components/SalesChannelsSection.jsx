import React from "react";
import { Box, Text, Swiper } from "zmp-ui";

const SalesChannelsSection = () => {
  // 1. DỮ LIỆU ĐÃ ĐỔI TỪ ICON SANG LINK ẢNH (IMAGE)
  const channels = [
    {
      id: 1,
      title: "KÊNH BÁN HÀNG FACEBOOK",
      desc: "Tiếp cận hơn 60 triệu người dùng tại Việt Nam. Bạn có thể tạo fanpage và phát triển hoàn toàn miễn phí. Bạn luôn có sẵn lượt tương tác miễn phí từ bạn bè, chia sẻ qua các group.",
      image: "https://azmedia.com.vn/wp-content/uploads/2020/10/icon-facebook.jpg", // BẠN THAY LINK ẢNH VÀO ĐÂY
      titleColor: "text-blue-600",
      borderColor: "border-blue-600"
    },
    {
      id: 2,
      title: "QUẢNG CÁO GOOGLE ADS",
      desc: "Trang web của bạn sẽ được hiển thị trên bộ máy tìm kiếm của Google. Sản phẩm của bạn sẽ tiếp cận với các khách hàng đang có nhu cầu nên tỷ lệ chốt là cao nhất.",
      image: "https://azmedia.com.vn/wp-content/uploads/2019/06/google-logo.png", // BẠN THAY LINK ẢNH VÀO ĐÂY
      titleColor: "text-blue-600",
      borderColor: "border-blue-600"
    },
    {
      id: 3,
      title: "KÊNH THƯƠNG MẠI ĐIỆN TỬ",
      desc: "Hệ thống thương mại điện tử Việt Nam đang phát triển mạnh mẽ với hàng triệu đơn hàng mỗi ngày. Bạn có thể phát triển các gian hàng tự động trên các trang thương mại điện tử để tiếp cận khách hàng một cách hiệu quả nhất.",
      image: "https://azmedia.com.vn/wp-content/uploads/2019/06/Car-Coins-512.png", // BẠN THAY LINK ẢNH VÀO ĐÂY
      titleColor: "text-blue-800",
      borderColor: "border-blue-800"
    },
    {
      id: 4,
      title: "KÊNH BÁN HÀNG ZALO",
      desc: "Zalo là mạng lưới chat và gọi điện online lớn nhất Việt Nam. Với chức năng tìm kiếm người dùng một cách thông minh, bạn có thể dùng zalo để tiếp cận khách hàng tiềm năng miễn phí.",
      image: "https://azmedia.com.vn/wp-content/uploads/2019/06/Zalo-bong-bong-chat-logo200.png", // BẠN THAY LINK ẢNH VÀO ĐÂY
      titleColor: "text-blue-500",
      borderColor: "border-blue-500"
    },
    {
      id: 5,
      title: "KÊNH VIDEO YOUTUBE",
      desc: "20 triệu người Việt Nam theo dõi youtube mỗi ngày qua các thiết bị tivi, laptop, smartphone. Đây là kênh giúp minh họa sản phẩm, dịch vụ sinh động nhất, thuyết phục khách hàng tốt nhất.",
      image: "https://azmedia.com.vn/wp-content/uploads/2019/06/youtube-512.png", // BẠN THAY LINK ẢNH VÀO ĐÂY
      titleColor: "text-red-600",
      borderColor: "border-red-600"
    }
  ];

  return (
    // Thêm overflow-hidden ở khối to nhất để đảm bảo không có thành phần nào chọc ra ngoài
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

export default SalesChannelsSection;