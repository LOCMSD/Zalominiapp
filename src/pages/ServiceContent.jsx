import React from "react";
import { Page, Header, Box, Text, Button, Icon, Grid } from "zmp-ui";

const ServiceContent = () => {
  // DỮ LIỆU 10 LĨNH VỰC BÀI MẪU 
  const sampleTopics = [
    { name: "Bất động sản", link: "https://drive.google.com/drive/mobile/folders/1rl-WXPQ9pNYll9YyWDs2yWwKtD3eb37P?usp=sharing" },
    { name: "Du lịch", link: "https://drive.google.com/drive/folders/1MrLARzVS9PCgizNvHbKkCf8XPFisoWa1?usp=sharing" },
    { name: "Xe cộ", link: "https://drive.google.com/drive/folders/1R3lgnf5_C42TVP7aIHiya5p65EPweuWC?usp=sharing" },
    { name: "Làm đẹp", link: "https://drive.google.com/drive/folders/19RqUC3iIt45e2L3wm3czZJv5J-TMzSsx?usp=sharing" },
    { name: "Thiết kế", link: "https://drive.google.com/open?id=14c5PLRg7YuClyr74SC2i-ea74Z6e0RBt" },
    { name: "Xây dựng", link: "https://drive.google.com/drive/folders/1iQ4Pfh6585bZX-zGVQd4bHZH7tFWOVCd?usp=sharing" },
    { name: "Giáo dục", link: "https://drive.google.com/drive/folders/1JomCK2xhkHRHkGsr27r8CTYpw0JGpguW?usp=sharing" },
    { name: "Công nghệ", link: "https://drive.google.com/drive/folders/1UvcT9WdXC4wjfqTiajVmM8IHQYbj8M2P?usp=sharing" },
    { name: "Y dược", link: "https://drive.google.com/drive/folders/1fr42up0S_m1kTUXBgVS7izAfGNKLZYch?usp=sharing" },
    { name: "Dịch vụ", link: "https://drive.google.com/drive/folders/15jmJnqvoenha3JAS5mlXRU74bcP0U4jR?usp=sharing" }
  ];

  return (
    <Page className="bg-gray-50">
      {/* HEADER CỐ ĐỊNH */}
      <Header 
        title="Viết bài Content" 
        showBackIcon={true} 
        className="custom-az-header z-50" 
      />
      <style>{`
        .custom-az-header { background: linear-gradient(90deg, #f68b1f 0%, #ffb366 100%) !important; color: white !important; }
        .custom-az-header i { color: white !important; }
      `}</style>

      <Box className="pb-24">
        
        {/* BANNER CHÍNH */}
        <Box className="w-full bg-white mb-2">
          <img 
            src="[THAY_LINK_ẢNH_BANNER_CONTENT_VÀO_ĐÂY]" 
            alt="Viết bài Content AZ Media" 
            className="w-full h-auto object-cover"
          />
        </Box>

        {/* LỜI MỞ ĐẦU */}
        <Box className="p-5 bg-white shadow-sm border-b border-gray-100">
          <Text size="xLarge" bold className="text-orange-600 mb-3 text-center">
            Bạn có muốn website của mình xuất hiện trên Google?
          </Text>
          <Text className="text-gray-700 leading-relaxed text-center whitespace-normal break-words mb-4">
            Nội dung Content chất sẽ giúp bạn sẽ có ngay đơn hàng từ website cũng như tăng khả năng nhận diện thương hiệu từ Google.
          </Text>
          <Box className="flex justify-center gap-3">
             <Button size="small" variant="secondary" className="bg-orange-50 text-orange-600 border border-orange-200 font-bold rounded-full">
                Tài liệu hướng dẫn
             </Button>
             <Button size="small" className="bg-orange-500 text-white font-bold rounded-full" onClick={() => window.open('tel:0968825068')}>
                Gọi ngay: 0968.825.068
             </Button>
          </Box>
        </Box>

        {/* HƯỚNG DẪN TỐI ƯU HÓA */}
        <Box className="p-4 bg-white mb-2 shadow-sm">
          <Text size="large" bold className="text-blue-800 mb-2 uppercase">
            Làm sao để thực hiện được điều ấy?
          </Text>
          <Text className="text-gray-600 mb-4 whitespace-normal break-words">
            Hãy tối ưu hóa nội dung của website như sau:
          </Text>
          
          <Box className="flex flex-col gap-4">
            <Box className="flex gap-3 items-start p-3 bg-gray-50 rounded-xl border border-gray-100">
              <Icon icon="zi-search" className="text-blue-500 text-2xl mt-1 flex-shrink-0" />
              <Box>
                <Text bold className="text-gray-800 mb-1">Bài viết tối ưu đúng từ khóa</Text>
                <Text size="small" className="text-gray-600 whitespace-normal break-words">Bài viết đúng từ khóa cần thiết sẽ tối ưu kết quả tìm kiếm Google hiệu quả. Ngoài ra phải được trỏ link.</Text>
              </Box>
            </Box>
            
            <Box className="flex gap-3 items-start p-3 bg-gray-50 rounded-xl border border-gray-100">
              <Icon icon="zi-clock-1" className="text-green-500 text-2xl mt-1 flex-shrink-0" />
              <Box>
                <Text bold className="text-gray-800 mb-1">Bài viết up đều đặn mỗi ngày</Text>
                <Text size="small" className="text-gray-600 whitespace-normal break-words">Tăng uy tín website bằng up bài mỗi ngày lên web. Ít nhất 1 bài ở website chính và 3- 5 bài ở hệ thống web phụ.</Text>
              </Box>
            </Box>

            <Box className="flex gap-3 items-start p-3 bg-gray-50 rounded-xl border border-gray-100">
              <Icon icon="zi-check-circle" className="text-orange-500 text-2xl mt-1 flex-shrink-0" />
              <Box>
                <Text bold className="text-gray-800 mb-1">Bài viết chuẩn 100% unique</Text>
                <Text size="small" className="text-gray-600 whitespace-normal break-words">Bài viết không copy, không dính link từ website khác. Văn phong đọc tự nhiên, hướng đến người đọc.</Text>
              </Box>
            </Box>

            <Box className="flex gap-3 items-start p-3 bg-gray-50 rounded-xl border border-gray-100">
              <Icon icon="zi-photo" className="text-purple-500 text-2xl mt-1 flex-shrink-0" />
              <Box>
                <Text bold className="text-gray-800 mb-1">Bài viết kèm ảnh, hình thức chuẩn</Text>
                <Text size="small" className="text-gray-600 whitespace-normal break-words">Mỗi bài phải có ít nhất 2- 3 ảnh đã được tối ưu. Bài phải có tiêu đề đoạn và bố cục chuẩn SEO.</Text>
              </Box>
            </Box>
          </Box>

          <Box className="mt-5 bg-red-50 p-4 rounded-xl border-l-4 border-red-500 shadow-sm">
             <Text size="large" bold className="text-red-600 text-center whitespace-normal break-words">
               Nội dung chất lượng quyết định đến 70% yếu tố SEO và khả năng chốt đơn hàng của website !
             </Text>
          </Box>
        </Box>

        {/* GIẢI PHÁP CỦA CHÚNG TÔI */}
        <Box className="p-4 bg-gray-50 mb-2 shadow-sm border-t border-b border-gray-200">
          <Text size="large" bold className="text-gray-800 mb-1 text-center uppercase">
            Giải pháp của chúng tôi
          </Text>
          <Text size="small" className="text-orange-600 text-center mb-6 whitespace-normal break-words">
            AZ MEDIA cung ứng dịch vụ viết bài content chất lượng
          </Text>
          
          <Box className="flex flex-col gap-4">
            <Box className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 relative">
              <Text bold className="text-blue-700 mb-2">Bài nội dung website</Text>
              <Text size="small" className="text-gray-600 mb-3 whitespace-normal break-words">Bài viết mới, văn phong tự nhiên, chuẩn 100% unique. Tối ưu SEO theo các tiêu chuẩn mới nhất của Google.</Text>
              <Text bold className="text-orange-600">Giá chỉ từ 25 k/ bài</Text>
            </Box>
            
            <Box className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 relative">
              <Text bold className="text-blue-700 mb-2">Bài nội dung Fanpage</Text>
              <Text size="small" className="text-gray-600 mb-3 whitespace-normal break-words">Văn phong thân thiện, gần gũi, gây thu hút, câu view, tăng tương tác. Dẫn dắt đúng đặc trưng sản phẩm.</Text>
              <Text bold className="text-orange-600">Gói chăm sóc Fanpage</Text>
            </Box>
            
            <Box className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 relative">
              <Text bold className="text-blue-700 mb-2">Bài bán hàng Sale Pages</Text>
              <Text size="small" className="text-gray-600 mb-3 whitespace-normal break-words">Viết theo chuẩn bài bán hàng AIDA giúp gây chú ý và tăng tỷ lệ chốt đơn hàng. Dùng để chạy quảng cáo.</Text>
              <Text bold className="text-orange-600">Giá thỏa thuận</Text>
            </Box>
          </Box>
        </Box>

        {/* BẢNG GIÁ DỊCH VỤ */}
        <Box className="p-4 bg-white mb-2 shadow-sm">
           <Text size="large" bold className="text-orange-600 mb-6 text-center uppercase">Bảng giá tham khảo dịch vụ viết bài Content</Text>

           <Box className="flex flex-col gap-4">
             {/* Gói 1 */}
             <Box className="border border-blue-200 p-4 rounded-xl bg-blue-50 relative overflow-hidden">
               <Text size="small" className="text-blue-600 mb-1">Dành cho web chính</Text>
               <Text size="large" bold className="text-blue-800 mb-1">Bài content SEO chuẩn</Text>
               <Text size="small" bold className="text-blue-600 mb-4 bg-blue-100 inline-block px-2 py-1 rounded">1000 chữ/ bài</Text>
               <ul className="text-gray-700 text-sm space-y-2 mb-4 list-disc pl-5">
                 <li>Lên kế hoạch từ khóa</li>
                 <li>Up bài chuẩn SEO</li>
                 <li>Tối ưu hình ảnh</li>
                 <li>100% unique, chuẩn văn phạm</li>
                 <li>Giảm giá với số lượng lớn</li>
               </ul>
               <Button className="w-full bg-blue-600 text-white font-bold rounded-lg shadow-sm" onClick={() => window.open('tel:0968825068')}>Gọi để liên hệ mức giá</Button>
             </Box>

             {/* Gói 2 */}
             <Box className="border border-green-200 p-4 rounded-xl bg-green-50 relative overflow-hidden">
               <Text size="small" className="text-green-600 mb-1">Dành cho web vệ tinh</Text>
               <Text size="large" bold className="text-green-800 mb-1">Bài content đi link</Text>
               <Text size="small" bold className="text-green-600 mb-4 bg-green-100 inline-block px-2 py-1 rounded">400 chữ/ bài</Text>
               <ul className="text-gray-700 text-sm space-y-2 mb-4 list-disc pl-5">
                 <li>Lên kế hoạch từ khóa</li>
                 <li>Up bài chuẩn SEO</li>
                 <li>Đi link từ list diễn đàn</li>
                 <li>100% unique, đọc tự nhiên</li>
                 <li>Chỉ nhận từ 50 bài trở lên</li>
               </ul>
               <Button className="w-full bg-green-600 text-white font-bold rounded-lg shadow-sm" onClick={() => window.open('tel:0968825068')}>Gọi để liên hệ mức giá</Button>
             </Box>

             {/* Gói 3 */}
             <Box className="border border-purple-200 p-4 rounded-xl bg-purple-50 relative overflow-hidden">
               <Text size="small" className="text-purple-600 mb-1">Dành cho bán hàng</Text>
               <Text size="large" bold className="text-purple-800 mb-1">Bài Sale Pages</Text>
               <Text size="small" bold className="text-purple-600 mb-4 bg-purple-100 inline-block px-2 py-1 rounded">trên 1200 chữ</Text>
               <ul className="text-gray-700 text-sm space-y-2 mb-4 list-disc pl-5">
                 <li>Tư vấn chiến lược Marketing</li>
                 <li>Viết theo ngôn từ quảng cáo</li>
                 <li>Thiết kế ảnh sản phẩm</li>
                 <li>Thiết kế video quảng cáo</li>
               </ul>
               <Button className="w-full bg-purple-600 text-white font-bold rounded-lg shadow-sm" onClick={() => window.open('tel:0968825068')}>Gọi để liên hệ mức giá</Button>
             </Box>
           </Box>
        </Box>

        {/* 10 LĨNH VỰC BÀI MẪU (Bong bóng cam) */}
        <Box className="p-4 bg-white shadow-sm border-t border-gray-100">
          <Text size="large" bold className="text-gray-800 mb-2 text-center uppercase">
            Vài lĩnh vực chúng tôi đã thực hiện
          </Text>
          <Text size="small" className="text-gray-500 mb-5 text-center">
            Bấm vào để đọc các bài mẫu tương ứng
          </Text>
          
          <Box className="flex flex-wrap gap-3 justify-center mb-4">
            {sampleTopics.map((topic, index) => (
              <Box 
                key={index}
                onClick={() => window.open(topic.link, '_blank')}
                className="bg-orange-500 px-4 py-2 rounded-full shadow-md flex items-center gap-2 active:bg-orange-600 transition-colors"
              >
                <Text size="small" bold className="text-white whitespace-nowrap">{topic.name}</Text>
                <Icon icon="zi-chevron-right" className="text-white text-sm" />
              </Box>
            ))}
          </Box>
          <Text size="small" className="text-center text-gray-500 italic">... và nhiều những lĩnh vực khác</Text>
        </Box>

      </Box>

      {/* FIXED BUTTON BOTTOM */}
      <Box className="fixed bottom-0 left-0 right-0 p-3 bg-white border-t border-gray-200 z-50">
         <Button 
            className="w-full bg-orange-600 text-white font-bold py-3 rounded-full shadow-lg active:bg-orange-700"
            onClick={() => window.open('tel:0968825068')}
         >
            LIÊN HỆ TƯ VẤN NGAY
         </Button>
      </Box>
    </Page>
  );
};

export default ServiceContent;