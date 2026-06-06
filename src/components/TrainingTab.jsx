import React, { useState } from "react";
import { Box, Text, Icon, Button } from "zmp-ui";
import { basicCourses } from "../data/basicCourses";

// --- DANH SÁCH BÀI VIẾT TIN TỨC AZMEDIA CỐ ĐỊNH ---
const azNewsArticles = [
  { id: 1, title: "Đào Tạo Digital Marketing Đà Nẵng AZ Media", img: "https://via.placeholder.com/150" },
  { id: 2, title: "Tối ưu Google Ads hiệu quả với 7 lời khuyên từ chuyên gia | AZ Media", img: "https://via.placeholder.com/150" },
  { id: 3, title: "Cảm nhận học viên khóa 12 về bí quyết bán hàng và kinh doanh online", img: "https://via.placeholder.com/150" },
  { id: 4, title: "Tìm kiếm dịch vụ SEO uy tín tại Cần Thơ ở đâu?", img: "https://via.placeholder.com/150" },
  { id: 5, title: "Khóa học Google Ads Đà Nẵng AZ Media", img: "https://via.placeholder.com/150" },
  { id: 6, title: "Báo Cần Thơ Online nói gì về các khóa học đào tạo của AZ COACH CẦN THƠ?", img: "https://via.placeholder.com/150" },
];

const TrainingTab = () => {
  const [showBasicCourses, setShowBasicCourses] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  // Danh mục phân loại các nhóm khóa học chính tại AZ Media
  const courseCategories = [
    { id: 0, name: "Lớp cơ bản", icon: "zi-book", color: "text-orange-500" },
    { id: 1, name: "Huấn luyện khởi nghiệp Online", icon: "zi-send", color: "text-blue-500" },
    { id: 2, name: "Đào tạo INHOUSE cho Doanh nghiệp", icon: "zi-home", color: "text-purple-500" },
    { id: 3, name: "Lớp nâng cao", icon: "zi-poll", color: "text-red-500" },
    { id: 4, name: "Đào tạo phòng Marketing doanh nghiệp", icon: "zi-group", color: "text-indigo-500" },
    { id: 5, name: "Khóa học TP HCM", icon: "zi-location", color: "text-green-500" }
  ];

  // --- MÀN HÌNH XEM CHI TIẾT KHÓA HỌC (QUÉT MẢNG SECTIONS TUẦN TỰ 1:1) ---
  if (selectedCourse) {
    const hasSections = selectedCourse.sections && selectedCourse.sections.length > 0;

    return (
      <Box className="bg-white min-h-screen relative">
        {/* NÚT QUAY LẠI GHIM TRÊN ĐẦU GÓC MỤC (STICKY TOP) */}
        <Box className="sticky top-0 bg-white/95 backdrop-blur-sm px-4 py-3 border-b border-gray-100 z-50 flex items-center shadow-sm">
          <button
            onClick={() => setSelectedCourse(null)}
            className="flex items-center gap-1 text-gray-600 hover:text-orange-500 font-medium transition-colors bg-gray-50 hover:bg-orange-50 px-3 py-1.5 rounded-lg border border-gray-200"
          >
            <Icon icon="zi-chevron-left" className="text-base" />
            <span className="text-sm">Trở về</span>
          </button>
        </Box>

        <Box className="p-4">
          {/* Banner riêng của từng khóa học nếu có */}
          {selectedCourse.image && (
            <img
              src={selectedCourse.image}
              alt={selectedCourse.title}
              className="w-full rounded-xl mb-4 object-cover"
            />
          )}

          {/* Tiêu đề chính của bài viết khóa học */}
          <Text bold size="large" className="text-orange-600 mb-4 uppercase leading-snug">
            {selectedCourse.title}
          </Text>

          {/* HIỂN THỊ NỘI DUNG 1:1 THEO THỨ TỰ TRÊN WEB */}
          {hasSections ? (
            <Box className="space-y-4 mb-8">
              {selectedCourse.sections.map((section, index) => {
                switch (section.type) {

                  // 1. Dạng đoạn văn văn bản thông thường
                  case "paragraph":
                    return (
                      <Text key={index} size="small" className="text-gray-700 leading-relaxed text-justify whitespace-pre-line">
                        {section.content}
                      </Text>
                    );

                  // 2. Dạng đề mục nhỏ / Tiêu đề khối
                  case "heading":
                    return (
                      <Text key={index} bold className="text-orange-600 mt-4 mb-2 uppercase leading-snug">
                        {section.content}
                      </Text>
                    );

                  // 3. Dạng khối danh sách liệt kê
                  case "list":
                    return (
                      <Box key={index} className="space-y-1 pl-1">
                        {section.items?.map((item, idx) => (
                          <Text key={idx} size="small" className="text-gray-600 leading-relaxed text-justify">
                            • {item}
                          </Text>
                        ))}
                      </Box>
                    );

                  // 4. Dạng khối nhấn mạnh thông tin
                  case "highlight":
                    return (
                      <Box key={index} className="bg-orange-50/60 p-3 rounded-xl border border-orange-100 my-2">
                        <Text size="small" bold className="text-orange-700 whitespace-pre-line leading-relaxed">
                          {section.content}
                        </Text>
                      </Box>
                    );

                  // [MỚI] 5. Bố cục hiển thị hình ảnh chèn giữa bài
                  case "image":
                    return (
                      <Box key={index} className="my-3 text-center">
                        <img
                          src={section.src || "https://via.placeholder.com/400x250?text=AZ+Media"}
                          alt={section.caption || "Hình ảnh bài viết"}
                          className="w-full h-auto rounded-xl shadow-sm max-h-64 object-cover"
                        />
                        {section.caption && (
                          <Text size="xxSmall" className="text-gray-400 italic mt-1 block">
                            {section.caption}
                          </Text>
                        )}
                      </Box>
                    );

                  // [MỚI] 6. Bố cục hiển thị Video YouTube chuẩn khung hình mobile
                  case "youtube":
                    return (
                      <Box key={index} className="my-4 overflow-hidden rounded-xl shadow-sm aspect-video w-full bg-black">
                        <iframe
                          className="w-full h-full"
                          src={`https://www.youtube.com/embed/${section.videoId}`}
                          title="YouTube video player"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        ></iframe>
                      </Box>
                    );

                  // 7. Khối liên hệ chân trang
                  case "contact":
                    return (
                      <Box key={index} className="border-t border-gray-100 pt-4 mt-4 space-y-1">
                        <Text bold className="text-orange-600 mb-2">{section.title}</Text>
                        {section.details?.map((detail, idx) => (
                          <Text key={idx} size="small" className="text-gray-700 leading-relaxed">
                            {detail}
                          </Text>
                        ))}
                      </Box>
                    );

                  // Bổ sung các case này vào cấu trúc switch(section.type) của bạn:

                  // 1. Render bảng danh sách khóa học liên quan gọn gàng
                  case "table":
                    return (
                      <Box key={index} className="my-4 overflow-x-auto border border-gray-200 rounded-xl shadow-sm">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="bg-orange-500 text-white">
                              {section.headers?.map((head, idx) => (
                                <th key={idx} className="p-3 font-bold uppercase tracking-wider border-b border-gray-200">{head}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {section.rows?.map((row, rIdx) => (
                              <tr key={rIdx} className="hover:bg-orange-50/30 transition-colors odd:bg-gray-50/50">
                                {row.map((cell, cIdx) => (
                                  <td key={cIdx} className="p-3 border-b border-gray-100 text-gray-700 font-medium">{cell}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </Box>
                    );

                  // 2. Render khung ảnh cơ sở vật chất (Ghi nhớ bố cục lưới 2 cột bạn yêu cầu)
                  case "facilitiesSection":
                    const { title, description, images } = section.facilitiesSection;
                    return (
                      <Box key={index} className="my-4 bg-white p-1 rounded-xl">
                        {title && <Text bold className="text-orange-600 mb-1 uppercase text-sm">{title}</Text>}
                        {description && <Text size="small" className="text-gray-600 mb-3 leading-relaxed text-justify">{description}</Text>}

                        {/* Khung lưới chia 2 cột */}
                        <Box className="grid grid-cols-2 gap-3">
                          {images?.map((img, imgIdx) => (
                            <Box key={imgIdx} className="overflow-hidden rounded-xl border border-gray-200 shadow-sm bg-gray-50 flex flex-col">
                              {/* Hiển thị hình ảnh thực tế từ url src */}
                              <img
                                src={img.src || "https://via.placeholder.com/150?text=AZ+Media"}
                                alt={img.label}
                                className="w-full h-24 object-cover"
                              />
                              {/* Thanh tiêu đề dưới chân ảnh */}
                              <Box className="p-2 bg-white text-center border-t border-gray-100">
                                <Text size="xxSmall" bold className="text-gray-500 italic block truncate">
                                  {img.label}
                                </Text>
                              </Box>
                            </Box>
                          ))}
                        </Box>
                      </Box>
                    );

                  // vì sao nên chọn az
                  case "featuresSection":
                    return (
                      <div key={index} className="my-6">
                        <h2 className="text-center font-bold text-xl text-orange-600 mb-6">{section.title}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          {section.features.map((item, idx) => (
                            <div key={idx} className="border border-orange-200 p-4 rounded text-center shadow-sm">
                              <img src={item.image} alt={item.heading} className="w-full h-48 object-cover rounded mb-4" />
                              <h3 className="font-bold text-lg text-orange-500 mb-2">{item.heading}</h3>
                              <p className="text-sm text-gray-600 text-justify">{item.description}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  
                  // cảm nghĩ học vien
                  case "testimonialsSection":
                    return (
                      <div key={index} className="my-10 bg-gradient-to-r from-amber-50 to-orange-100 py-12 px-4 rounded-xl">
                        <h2 className="text-center font-bold text-2xl text-orange-600 mb-8 tracking-wide">{section.title}</h2>

                        {/* Bạn có thể dùng Swiper/Slick Slider ở đây, hoặc dùng Grid như dưới nếu muốn hiện dạng danh sách */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                          {section.testimonials.map((item, idx) => (
                            <div key={idx} className="bg-white p-6 rounded-lg shadow-md flex flex-col justify-between text-center relative">
                              <div>
                                {/* Ảnh Avatar hình tròn */}
                                <div className="w-28 h-28 mx-auto rounded-full overflow-hidden mb-6 border-4 border-amber-100">
                                  <img src={item.avatar || "placeholder-avatar.png"} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                                {/* Nội dung phản hồi */}
                                <p className="text-sm text-gray-600 italic leading-relaxed mb-6">"{item.content}"</p>
                              </div>

                              {/* Thông tin học viên ở đáy card */}
                              <div>
                                <h4 className="font-bold text-lg text-gray-800">{item.name}</h4>
                                <p className="text-xs font-semibold text-slate-400 mt-1 uppercase tracking-wider">{item.role}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  
                  // hiển thị các chuyên gia
                  case "expertsSection":
                    return (
                      <div key={index} className="my-12 max-w-6xl mx-auto px-4">
                        {/* Tiêu đề phần chuyên gia */}
                        <h2 className="text-center font-bold text-2xl text-orange-600 mb-10 tracking-wide uppercase">
                          {section.title}
                        </h2>

                        {/* Lưới hiển thị danh sách dạng 3 cột */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                          {section.experts.map((expert, idx) => (
                            <div key={idx} className="bg-slate-50 p-6 rounded-lg text-center shadow-sm flex flex-col justify-between items-center border border-gray-100">
                              <div className="flex flex-col items-center">
                                {/* Khung ảnh tròn với viền trang trí giống ảnh mẫu */}
                                <div className="w-44 h-44 rounded-full p-1 border-2 border-orange-400 relative overflow-hidden mb-6 bg-white">
                                  <img
                                    src={expert.avatar || "placeholder-avatar.png"}
                                    alt={expert.name}
                                    className="w-full h-full object-cover rounded-full"
                                  />
                                </div>

                                {/* Tên và chức vụ */}
                                <h3 className="font-bold text-xl text-red-500 mb-1">{expert.name}</h3>
                                <p className="text-sm font-medium text-gray-400 mb-4 italic">{expert.role}</p>

                                {/* Tiểu sử tóm tắt */}
                                <p className="text-sm text-gray-500 leading-relaxed text-justify px-2 mb-6">
                                  {expert.bio}
                                </p>
                              </div>

                              {/* Icon mạng xã hội ở dưới đáy card */}
                              {expert.socials?.facebook && (
                                <a
                                  href={expert.socials.facebook}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-blue-600 hover:text-white transition-colors duration-200"
                                >
                                  <i className="fab fa-facebook-f text-xs"></i>
                                </a>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    );

                  default:
                    return null;
                }
              })}
            </Box>
          ) : (
            <Box className="my-6">
              <Text size="small" className="text-gray-500 italic">Thông tin chi tiết khóa học đang được cập nhật...</Text>
            </Box>
          )}

          <hr className="my-6 border-gray-200" />

          {/* --- TIN TỨC AZMEDIA CỐ ĐỊNH Ở CUỐI MÀN HÌNH CHI TIẾT --- */}
          <Box className="mt-4 pb-12">
            <Box className="text-center mb-6">
              <Text bold size="large" className="text-orange-500 inline-block relative pb-2">
                Bài viết tin tức AZMEDIA
                <span className="absolute bottom-0 left-1/4 right-1/4 h-0.5 bg-orange-400"></span>
              </Text>
            </Box>

            <Box className="grid grid-cols-1 gap-4">
              {azNewsArticles.map((article) => (
                <Box
                  key={article.id}
                  className="border border-orange-200 rounded-2xl overflow-hidden shadow-sm bg-white flex flex-col h-full"
                >
                  <Box className="w-full h-36 bg-gray-50 flex items-center justify-center overflow-hidden border-b border-gray-100">
                    <img
                      src={article.img}
                      alt={article.title}
                      className="w-full h-full object-cover"
                      onError={(e) => { e.target.src = "https://via.placeholder.com/300x180?text=AZ+Media"; }}
                    />
                  </Box>
                  <Box className="p-3 flex-grow flex items-center justify-center text-center">
                    <Text size="small" bold className="text-gray-700 line-clamp-3">
                      {article.title}
                    </Text>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>

        </Box>
      </Box>
    );
  }

  // --- MÀN HÌNH DANH SÁCH CHÍNH ---
  return (
    <Box className="pb-8 bg-gray-50 h-full">
      <Box className="w-full bg-white shadow-sm">
        <img
          src="https://azmedia.com.vn/wp-content/uploads/2021/04/Banner-01.png"
          alt="Khóa học Marketing Online"
          className="w-full h-auto object-cover"
        />
      </Box>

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

      <Box className="p-4 bg-white shadow-sm mt-2">
        <Text size="large" bold className="text-gray-800 mb-4 uppercase text-center border-b border-gray-100 pb-3">
          Các khóa học hiện tại
        </Text>

        <Box className="flex flex-col gap-3">
          {courseCategories.map((category) => (
            <React.Fragment key={category.id}>
              <Box
                onClick={() => {
                  if (category.id === 0) {
                    setShowBasicCourses(!showBasicCourses);
                  }
                }}
                className="flex items-center p-3 border border-gray-100 rounded-xl bg-white shadow-sm active:bg-orange-50 transition-colors"
              >
                <Box className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mr-3 flex-shrink-0">
                  <Icon icon={category.icon} className={`text-2xl ${category.color}`} />
                </Box>

                <Box className="flex-1">
                  <Text bold className="text-gray-800 whitespace-normal break-words leading-tight">
                    {category.name}
                  </Text>
                  <Text size="xSmall" className="text-blue-500 mt-1 font-medium">
                    {category.id === 0 ? (showBasicCourses ? "Thu gọn danh sách" : "Xem các khóa học") : "Xem chi tiết khóa học"}
                  </Text>
                </Box>

                <Icon
                  icon={category.id === 0 && showBasicCourses ? "zi-chevron-up" : "zi-chevron-right"}
                  className="text-gray-400"
                />
              </Box>

              {category.id === 0 && showBasicCourses && (
                <Box className="ml-4 mt-2 mb-2 flex flex-col gap-2">
                  {basicCourses.map((item) => (
                    <Box
                      key={item.id}
                      onClick={() => setSelectedCourse(item)}
                      className="bg-orange-50 border border-orange-100 rounded-lg p-3 active:bg-orange-100"
                    >
                      <Text bold className="text-gray-800 text-sm">{item.title}</Text>
                      <Text size="xSmall" className="text-orange-500 mt-1 font-medium">
                        Xem chi tiết khóa học →
                      </Text>
                    </Box>
                  ))}
                </Box>
              )}
            </React.Fragment>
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