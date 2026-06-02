import React from "react";
import { Page, Header, Box, Text, Button, Icon, Grid } from "zmp-ui";

const ServiceFacebook = () => {
  return (
    <Page className="bg-gray-50">
      {/* HEADER CỐ ĐỊNH */}
      <Header 
        title="Quảng cáo Facebook" 
        showBackIcon={true} 
        className="custom-az-header z-50" 
      />
      <style>{`
        .custom-az-header { background: linear-gradient(90deg, #f68b1f 0%, #ffb366 100%) !important; color: white !important; }
        .custom-az-header i { color: white !important; }
      `}</style>

      <Box className="pb-24">
        
        {/* BANNER CHÍNH (Đã thả tự do chiều cao) */}
        <Box className="w-full bg-white mb-2">
          <img 
            src="[THAY_LINK_ẢNH_BANNER_FACEBOOK_VÀO_ĐÂY]" 
            alt="Quảng cáo Facebook AZ Media" 
            className="w-full h-auto object-cover"
          />
        </Box>

        {/* LỜI MỞ ĐẦU */}
        <Box className="p-5 bg-white shadow-sm border-b border-gray-100">
          <Text size="large" bold className="text-orange-600 mb-3 italic text-center">
            "Nơi nào có nhiều người, nơi đó có nhiều tiền"
          </Text>
          <Text className="text-gray-700 leading-relaxed text-center whitespace-normal break-words">
            Vậy nên, khi kinh doanh Online, bạn không thể bỏ qua Facebook – mạng xã hội tập trung đông người dùng nhất trên thế giới.
          </Text>
        </Box>

        {/* ẢNH MINH HỌA TRÀN LỀ (Thả tự do chiều cao, không cắt gọt) */}
        <Box className="w-full bg-white mb-2">
            <img
            src="https://azmedia.com.vn/wp-content/uploads/2019/08/xu-huong-facebook-marketing.jpg"
            alt="Xu hướng Facebook"
            className="w-full h-auto object-cover"
            />
        </Box>

        {/* THỐNG KÊ FACEBOOK */}
        <Box className="bg-gray-100 py-5 mb-2">
          {/* Tiêu đề */}
          <Box className="bg-indigo-700 py-2 mx-3 rounded">
            <Text
              bold
              size="large"
              className="text-white text-center"
            >
              Ảnh hưởng của Facebook tại thị trường Việt Nam
            </Text>
          </Box>

          {/* Các vòng tròn */}
          <Box className="flex flex-wrap justify-center gap-4 mt-5 px-3">
            
            <Box
              className="bg-white rounded-full shadow-lg flex flex-col justify-center items-center"
              style={{ width: 140, height: 140 }}
            >
              <Text bold size="xxLarge" className="text-cyan-500">
                50
              </Text>
              <Text size="xSmall" className="text-center">
                TRIỆU NGƯỜI
              </Text>
              <Text size="xSmall" className="text-center">
                DÙNG
              </Text>
            </Box>

            <Box
              className="bg-white rounded-full shadow-lg flex flex-col justify-center items-center"
              style={{ width: 140, height: 140 }}
            >
              <Text bold size="xxLarge" className="text-cyan-500">
                240
              </Text>
              <Text size="xSmall" className="text-center">
                TRIỆU USD
              </Text>
              <Text size="xSmall" className="text-center">
                QUẢNG CÁO
              </Text>
            </Box>

            <Box
              className="bg-white rounded-full shadow-lg flex flex-col justify-center items-center"
              style={{ width: 140, height: 140 }}
            >
              <Text bold size="xxLarge" className="text-cyan-500">
                40
              </Text>
              <Text size="xSmall" className="text-center">
                % NGƯỜI DÙNG
              </Text>
              <Text size="xSmall" className="text-center">
                TỪNG MUA SẮM
              </Text>
            </Box>

            <Box
              className="bg-white rounded-full shadow-lg flex flex-col justify-center items-center"
              style={{ width: 140, height: 140 }}
            >
              <Text bold size="xxLarge" className="text-cyan-500">
                80
              </Text>
              <Text size="xSmall" className="text-center">
                TRIỆU PHÚ TỪ
              </Text>
              <Text size="xSmall" className="text-center">
                FACEBOOK
              </Text>
            </Box>

          </Box>
        </Box>

        {/* ƯU ĐIỂM CỦA QUẢNG CÁO FACEBOOK */}
        <Box className="p-4 bg-white mb-2 shadow-sm">
          <Text size="large" bold className="text-orange-800 mb-3 uppercase">
            Vì sao bạn nên chọn Quảng cáo Facebook ?
          </Text>
          <Text className="text-gray-700 leading-relaxed mb-4 whitespace-normal break-words">
            Mạng xã hội Facebook có lợi thế lớn nhất chính là lượng người dùng đông nhất hiện nay. Tại Việt Nam cứ 100 người sử dụng Internet thì có đến hơn 95 người dùng Facebook.
          </Text>
          
          <Box className="flex flex-col gap-3 mb-4">
            <Box className="flex gap-2 items-start">
              <Icon icon="zi-check-circle" className="text-green-500 mt-1" />
              <Text className="text-gray-700 whitespace-normal break-words">Target đối tượng khách hàng vô cùng thông minh và chính xác.</Text>
            </Box>
            <Box className="flex gap-2 items-start">
              <Icon icon="zi-check-circle" className="text-green-500 mt-1" />
              <Text className="text-gray-700 whitespace-normal break-words">Tiết kiệm khi chỉ trả tiền khi có lượt người xem tương tác.</Text>
            </Box>
            <Box className="flex gap-2 items-start">
              <Icon icon="zi-check-circle" className="text-green-500 mt-1" />
              <Text className="text-gray-700 whitespace-normal break-words">Bạn có thể điều chỉnh chi tiết gói quảng cáo với nhiều tính năng đa dạng.</Text>
            </Box>
            <Box className="flex gap-2 items-start">
              <Icon icon="zi-check-circle" className="text-green-500 mt-1" />
              <Text className="text-gray-700 whitespace-normal break-words">AI thông minh giúp phân bổ quảng cáo hợp lý, tối ưu tự động thông minh.</Text>
            </Box>
          </Box>
          
          {/* ẢNH MINH HỌA 1 (Thả tự do chiều cao) */}
          <Box className="w-full mt-4 mb-2">
             <img src="https://azmedia.com.vn/wp-content/uploads/2019/07/image-from-rawpixel-id-478385-recolor-1024x1024.png" alt="Minh họa Facebook 1" className="w-full h-auto object-cover rounded-lg shadow-sm" />
          </Box>
          <Box className="w-full mt-4 mb-2">
             <img src="https://azmedia.com.vn/wp-content/uploads/2019/07/image-from-rawpixel-id-477969-recolor-1024x819.png" alt="Minh họa Facebook 2" className="w-full h-auto object-cover rounded-lg shadow-sm" />
          </Box>
        </Box>

        {/* HIỆU QUẢ & CHUẨN BỊ */}
        <Box className="p-4 bg-orange-50 mb-2 shadow-sm border-t border-b border-orange-100">
          <Text size="large" bold className="text-orange-600 mb-2">Hiệu quả của Quảng cáo Facebook</Text>
          <Text className="text-gray-700 leading-relaxed mb-3 whitespace-normal break-words">
            Chỉ riêng tại Việt Nam, có đến hơn hàng triệu USD giao dịch, mua hàng qua Facebook. Rất nhiều cửa hàng online đã thành công và trở thành triệu phú từ Quảng cáo Facebook.
          </Text>
          <Text className="text-gray-700 leading-relaxed mb-4 whitespace-normal break-words">
            Quảng cáo Facebook là phương thức quảng cáo Digital Marketing có doanh số lớn nhất tại Việt Nam, vượt qua cả Google, Zalo, Instagram,… Đặc biệt, kinh doanh trên Facebook rất phù hợp với khởi nghiệp do không cần số vốn nhiều.
          </Text>

          <Text size="large" bold className="text-orange-600 mb-2">Cần chuẩn bị gì khi Quảng cáo Facebook?</Text>
          <Text className="text-gray-700 leading-relaxed mb-4 whitespace-normal break-words">
            Quảng cáo Facebook tuy rất hiệu quả nhưng bạn nên nhớ rất nhiều đối thủ cạnh tranh của bạn cũng sử dụng Facebook để kinh doanh. Do đó, nếu kiến thức về kinh doanh facebook của bạn không vững, bạn vẫn có thể mất thị phần vào tay đối thủ. Bạn nên trang bị kiến thức thật kỹ lượng hoặc thuê dịch vụ chạy quảng cáo uy tín.
          </Text>

          {/* ẢNH MINH HỌA 2 (Thả tự do chiều cao) */}
          <Box className="w-full mt-4 mb-2">
             <img src="https://azmedia.com.vn/wp-content/uploads/2019/08/sell-on-fb.png" alt="Minh họa Facebook 2" className="w-full h-auto object-cover rounded-lg shadow-sm" />
          </Box>
        </Box>

        {/* GIẢI PHÁP CỦA AZ MEDIA */}
        <Box className="p-4 bg-white mb-2 shadow-sm">
          <Text size="large" bold className="text-blue-800 mb-4 text-center">
            AZ MEDIA giúp bạn chinh phục thị trường Facebook như thế nào?
          </Text>
          
          <Box className="flex flex-col gap-4">
            <Box className="bg-gray-50 p-4 rounded-xl border border-gray-100">
              <Text bold className="text-blue-600 mb-2">1. Đào tạo bán hàng Facebook</Text>
              <Text size="small" className="text-gray-600 whitespace-normal break-words">Bạn sẽ được học về kỹ thuật bán hàng trên Facebook cũng như chiến lược xây dựng Fanpage hiệu quả. Bạn có thể tự thực hành để phát triển cửa hàng của mình, phù hợp cho khởi nghiệp.</Text>
            </Box>
            
            <Box className="bg-gray-50 p-4 rounded-xl border border-gray-100">
              <Text bold className="text-blue-600 mb-2">2. Gói tư vấn và chạy quảng cáo</Text>
              <Text size="small" className="text-gray-600 whitespace-normal break-words">Đội ngũ chuyên gia sẽ phân tích, đưa ra giải pháp và thực hiện chiến dịch quảng cáo để giúp bạn tăng doanh số. Chi phí gói quảng cáo phù hợp với ngân sách quảng cáo của bạn.</Text>
            </Box>
            
            <Box className="bg-gray-50 p-4 rounded-xl border border-gray-100">
              <Text bold className="text-blue-600 mb-2">3. Gói tối ưu và chăm sóc Fanpage</Text>
              <Text size="small" className="text-gray-600 whitespace-normal break-words">Fanpage chính là cửa hàng đại diện của bạn trên thế giới Facebook. Việc chăm sóc Fanpage làm bạn tốn nhiều thời gian, đòi hỏi chuyên môn nên bạn có thể chọn lựa gửi gắm cho chúng tôi.</Text>
            </Box>
          </Box>
        </Box>

        {/* BẢNG GIÁ DỊCH VỤ */}
        <Box className="p-4 bg-white mb-2 shadow-sm">
           <Text size="large" bold className="text-orange-600 mb-2 text-center uppercase">Báo giá gói chăm sóc Fanpage</Text>
           <Text size="small" className="text-gray-600 mb-6 text-center whitespace-normal break-words">Giúp fanpage của bạn trở nên chuyên nghiệp và tối ưu hiệu quả chạy quảng cáo</Text>

           <Box className="flex flex-col gap-4">
             {/* Gói 1 */}
             <Box className="border border-blue-200 p-4 rounded-xl bg-blue-50 relative overflow-hidden">
               <Text size="large" bold className="text-blue-800 mb-1">Gói khởi nghiệp</Text>
               <Text size="small" className="text-blue-600 mb-3">Giải pháp tiết kiệm nhất</Text>
               <Text size="xLarge" bold className="text-orange-600 mb-3">3 triệu đồng/tháng</Text>
               <ul className="text-gray-700 text-sm space-y-2 mb-4 list-disc pl-5">
                 <li>10 - 15 bài viết tương tác</li>
                 <li>Tối ưu Fanpage bán hàng</li>
               </ul>
               <Button className="w-full bg-blue-600 text-white font-bold rounded-lg shadow-sm">Chọn gói này</Button>
             </Box>

             {/* Gói 2 */}
             <Box className="border border-orange-200 p-4 rounded-xl bg-orange-50 relative overflow-hidden">
               <Box className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">PHỔ BIẾN</Box>
               <Text size="large" bold className="text-orange-800 mb-1">Gói chuyên nghiệp</Text>
               <Text size="small" className="text-orange-600 mb-3">Tạo kênh Fanpage chuyên nghiệp</Text>
               <Text size="xLarge" bold className="text-red-600 mb-3">5 triệu đồng/tháng</Text>
               <ul className="text-gray-700 text-sm space-y-2 mb-4 list-disc pl-5">
                 <li>15 bài viết tương tác</li>
                 <li>Tối ưu Fanpage bán hàng</li>
                 <li>4 bài Seeding tăng tương tác</li>
                 <li>1 bài Chạy Ads quảng cáo miễn phí</li>
               </ul>
               <Button className="w-full bg-orange-500 text-white font-bold rounded-lg shadow-sm">Chọn gói này</Button>
             </Box>

             {/* Gói 3 */}
             <Box className="border border-purple-200 p-4 rounded-xl bg-purple-50 relative overflow-hidden">
               <Text size="large" bold className="text-purple-800 mb-1">Gói doanh nghiệp</Text>
               <Text size="small" className="text-purple-600 mb-3">Giải pháp lâu dài cho thương hiệu</Text>
               <Text size="xLarge" bold className="text-purple-600 mb-3">10 triệu đồng/tháng</Text>
               <ul className="text-gray-700 text-sm space-y-2 mb-4 list-disc pl-5">
                 <li>30 bài viết tương tác</li>
                 <li>Tối ưu Fanpage bán hàng</li>
                 <li>5 bài Seeding tăng tương tác</li>
                 <li>2 bài bán hàng chạy Ads</li>
                 <li>3 Video Biên tập</li>
               </ul>
               <Button className="w-full bg-purple-600 text-white font-bold rounded-lg shadow-sm">Chọn gói này</Button>
             </Box>
           </Box>
        </Box>
      </Box>

      {/* FIXED BUTTON BOTTOM */}
      <Box className="fixed bottom-0 left-0 right-0 p-3 bg-white border-t border-gray-200 z-50">
         <Button 
            className="w-full bg-orange-600 text-white font-bold py-3 rounded-full shadow-lg active:bg-orange-700"
            onClick={() => window.open('tel:0968825068')}
         >
            LIÊN HỆ 0968.825.068
         </Button>
      </Box>
    </Page>
  );
};

export default ServiceFacebook;