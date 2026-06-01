import React from "react";
import { Box, Swiper } from "zmp-ui";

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

export default BannerSlider;