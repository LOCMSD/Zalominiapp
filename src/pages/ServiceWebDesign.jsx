import React from "react";
import { Page, Header, Box, Text, Button, Icon } from "zmp-ui";

const ServiceWebDesign = () => {
  return (
    <Page className="bg-gray-50">
      {/* HEADER CỐ ĐỊNH */}
      <Header 
        title="Thiết kế Website" 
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
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_5zrBgr1kWV8rv3oYXCrG7xGfrZR_V1Svcg&s" 
            alt="Thiết kế website AZ Media" 
            className="w-full h-48 object-cover bg-gray-200"
          />
        </Box>

        {/* PHẦN 1: VAI TRÒ WEBSITE */}
        <Box className="p-4 bg-white mb-2 shadow-sm">
          <Text size="large" bold className="text-orange-600 mb-3">
            Website có vai trò gì trong kinh doanh thời đại 4.0 ? 
          </Text>
          <Text className="text-gray-700 leading-relaxed mb-3 text-justify whitespace-normal break-words">
            Hiện nay tất cả mọi người hầu như đều sở hữu thiết bị để kết nối internet và thị trường bán hàng online đã chính thức chiếm thị phần lớn trong nhu cầu tiêu dùng, dịch vụ của xã hội. Do đó, nếu bạn chỉ tập trung mô hình kinh doanh truyền thống mà bỏ qua mảng online thì bạn đã mất một lượng khách hàng tiềm năng lớn.
          </Text>
          <Text className="text-gray-700 leading-relaxed mb-3 text-justify whitespace-normal break-words">
            Một website chính là bộ mặt, mặt tiền của cửa hàng hay doanh nghiệp của bạn trên thị trường internet. Khi bạn đã muốn đầu tư nghiêm túc thì một website hoàn chỉnh sẽ là nền tảng vững chắc để bạn bắt đầu mọi kế hoạch kinh doanh của mình.
          </Text>
        </Box>

        {/* PHẦN 2: WEBSITE CHẤT LÀ GÌ? */}
        <Box className="p-4 bg-white mb-2 shadow-sm">
          <Text size="large" bold className="text-blue-700 mb-3">
            Một website như thế nào mới là "chất" để giúp bạn bán được hàng? 
          </Text>
          <Text bold className="text-gray-800 mb-2">Phải chăng một website hiệu quả thì chỉ cần đẹp là đủ? </Text>
          <Text className="text-gray-700 leading-relaxed mb-4 whitespace-normal break-words">
            Một Wesite đẹp là cần thiết để khách hàng có thiện cảm ngay cái nhìn đầu tiên. Tuy nhiên, điều đó vẫn chưa đủ để có thể bán được hàng. Để bán được hàng, website của bạn phải tối ưu giao diện thuận tiện cho việc tương tác với khách hàng để bán hàng, tốc độ load nhanh, tích hợp các chức năng bán hàng,..
          </Text>
          
          <Text bold className="text-gray-800 mb-2">Website phải thân thiện, tối ưu với bộ máy tìm kiếm Google </Text>
          <Text className="text-gray-700 leading-relaxed whitespace-normal break-words">
            Điều này rất quan trọng để khách hàng có thể tìm thấy website của bạn thông qua những từ khóa cốt lõi. Ngoài giao diện website tối ưu SEO, tốc độ load nhanh thì nội dung bài viết trên website cũng phải chuẩn SEO, mang lại giá trị cho người đọc.
          </Text>
        </Box>

        {/* PHẦN 3: NỖI ĐAU KHÁCH HÀNG */}
        <Box className="p-4 bg-orange-50 mb-2 shadow-sm border-t border-b border-orange-100">
          <Text size="large" bold className="text-orange-600 mb-4">
            Bạn muốn thuê dịch vụ thiết kế website nhưng .... 
          </Text>
          <Box className="flex flex-col gap-2 mb-4">
            <Box className="flex gap-2 items-start"><Icon icon="zi-close-circle" className="text-red-500 mt-1" /><Text className="text-gray-700 whitespace-normal break-words">Thị trường thiết kế website giá cả quá chênh lệch khiến bạn lo lắng, ngại ngần.</Text></Box>
            <Box className="flex gap-2 items-start"><Icon icon="zi-close-circle" className="text-red-500 mt-1" /><Text className="text-gray-700 whitespace-normal break-words">Bạn không biết website của bạn đã chuẩn phù hợp với bán hàng hay chưa?</Text></Box>
            <Box className="flex gap-2 items-start"><Icon icon="zi-close-circle" className="text-red-500 mt-1" /><Text className="text-gray-700 whitespace-normal break-words">Bạn không có chuyên môn kỹ thuật để đánh giá và test chất lượng website</Text></Box>
            <Box className="flex gap-2 items-start"><Icon icon="zi-close-circle" className="text-red-500 mt-1" /><Text className="text-gray-700 whitespace-normal break-words">Bạn không biết website của mình đã chuẩn SEO hay chưa?</Text></Box>
            <Box className="flex gap-2 items-start"><Icon icon="zi-close-circle" className="text-red-500 mt-1" /><Text className="text-gray-700 whitespace-normal break-words">Bạn không biết nội dung website đã chuẩn SEO, phù hợp bán hàng hay chưa?</Text></Box>
            <Box className="flex gap-2 items-start"><Icon icon="zi-close-circle" className="text-red-500 mt-1" /><Text className="text-gray-700 whitespace-normal break-words">Bạn đã từng thuê dịch vụ nhưng họ hẹn tới hẹn lui, sửa tới sửa lui vẫn chưa xong web ?</Text></Box>
          </Box>
          <Box className="w-full h-40 bg-gray-200 rounded-lg overflow-hidden mb-4">
             <img src="https://azmedia.com.vn/wp-content/uploads/2019/08/Student-Thinking.png" alt="Nỗi lo thiết kế web" className="w-full h-full object-cover" />
          </Box>
          <Box className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-orange-500">
             <Text bold className="text-blue-700 mb-2">Với AZ Media, bạn không cần phải “biết” quá nhiều thứ. </Text>
             <Text className="text-gray-600 whitespace-normal break-words text-justify">Chúng tôi sẽ mang lại cho bạn một website “chuẩn không cần chỉnh” từ thẩm mỹ, tối ưu SEO, tối ưu bán hàng, tối ưu nội dung và giúp bạn ” an lòng” với mức giá phải chăng nhất! Ngoài thiết kế website, bạn còn có thể chọn các gói quản trị website gồm viết bài nội dung, thiết kế banner, nhập sản phẩm, chính sửa code, bảo hành hệ thống.</Text>
          </Box>
        </Box>

        {/* PHẦN 4: CÁC BƯỚC THỰC HIỆN & KHO GIAO DIỆN */}
        <Box className="p-4 bg-white mb-2 shadow-sm">
          <Text size="large" bold className="text-gray-800 mb-2">Bước 1: Chọn một giao diện từ kho theme của chúng tôi</Text>
          <Box className="grid grid-cols-2 gap-3 mb-6">
            {/* Lặp các giao diện (Đã xóa Box chứa ảnh img) */}
            {[
              { name: "Bất động sản", desc: "Giao diện cho phép hiển thị nhiều ảnh sản phẩm + chức năng liên hệ thống tin báo giá dự án, cập nhật tin mới...." },
              { name: "Nội thất", desc: "Giao diện sáng, bắt mắt, thể hiện rõ vật liệu" },
              { name: "Dịch vụ Spa", desc: "Trang nhã, nổi bật dịch vụ và công nghệ spa" },
              { name: "Tin tức", desc: "Hệ thống menu, chuyên mục bài viết, tin hot" },
              { name: "Giới thiệu công ty", desc: "Trình bày thế mạnh, đội ngũ và năng lực" },
              { name: "Cơ quan đoàn thể", desc: "Tập trung vào mảng đoàn thể, hoạt động chính" }
            ].map((theme, i) => (
              <Box key={i} className="border border-gray-200 rounded-lg p-3 flex flex-col items-center text-center bg-gray-50">
                <Text bold size="small" className="text-orange-600 mb-1">{theme.name}</Text>
                <Text size="xxSmall" className="text-gray-500 mb-3">{theme.desc}</Text>
                
              </Box>
            ))}
          </Box>

          <Text size="large" bold className="text-gray-800 mb-2 mt-4">Bước 2: Thêm vào nội dung bài viết phù hợp</Text>
          <Text className="text-blue-600 italic mb-4">Tham khảo dịch vụ viết bài của AZ MEDIA</Text>
          
          {/* BỐ TRÍ 7 ẢNH MINH HỌA CHO BƯỚC 2 */}
          <Box className="flex flex-col gap-3 mb-8">
             <img src="https://azmedia.com.vn/wp-content/uploads/2019/08/noi-dung-1.jpg" alt="Mẫu nội dung 1" className="w-full rounded-lg shadow-sm bg-gray-200" style={{ minHeight: '120px', objectFit: 'contain' }} />
             <img src="https://azmedia.com.vn/wp-content/uploads/2019/08/noi-dung-2.jpg" alt="Mẫu nội dung 2" className="w-full rounded-lg shadow-sm bg-gray-200" style={{ minHeight: '120px', objectFit: 'contain' }} />
             <img src="https://azmedia.com.vn/wp-content/uploads/2019/08/noi-dung-3.jpg" alt="Mẫu nội dung 3" className="w-full rounded-lg shadow-sm bg-gray-200" style={{ minHeight: '120px', objectFit: 'contain' }} />
             <img src="https://azmedia.com.vn/wp-content/uploads/2019/08/noi-dung-4.jpg" alt="Mẫu nội dung 4" className="w-full rounded-lg shadow-sm bg-gray-200" style={{ minHeight: '120px', objectFit: 'contain' }} />
             <img src="https://azmedia.com.vn/wp-content/uploads/2019/08/noi-dung-5.jpg" alt="Mẫu nội dung 5" className="w-full rounded-lg shadow-sm bg-gray-200" style={{ minHeight: '120px', objectFit: 'contain' }} />
             <img src="https://azmedia.com.vn/wp-content/uploads/2019/08/noi-dung-6.jpg" alt="Mẫu nội dung 6" className="w-full rounded-lg shadow-sm bg-gray-200" style={{ minHeight: '120px', objectFit: 'contain' }} />
             <img src="https://azmedia.com.vn/wp-content/uploads/2019/08/noi-dung-7.jpg" alt="Mẫu nội dung 7" className="w-full rounded-lg shadow-sm bg-gray-200" style={{ minHeight: '120px', objectFit: 'contain' }} />
          </Box>

          <Text size="large" bold className="text-gray-800 mb-2">Bước 3: Tối ưu giao diện trên nhiều thiết bị</Text>
          <Text className="text-gray-600 mb-3 whitespace-normal break-words">Chúng tôi sẽ giúp mọi thiết bị đều quan sát và sử dụng được các chức năng của website</Text>
          <Box className="w-full h-40 bg-gray-200 rounded-lg overflow-hidden mb-6">
             <img src="https://azmedia.com.vn/wp-content/uploads/2019/08/21.png" alt="Đa thiết bị" className="w-full h-full object-cover" />
          </Box>

          {/* ĐÃ BỔ SUNG PHẦN TÍCH HỢP TÍNH NĂNG AZ COACH */}
          <Box className="border-t border-gray-100 pt-6">
            <Text size="large" bold className="text-blue-700 mb-2">Tích hợp đầy đủ tính năng</Text>
            <Text className="text-gray-600 mb-4 whitespace-normal break-words">
              AZ COACH sẽ tích hợp đầy đủ các tính năng cần thiết để hoàn chỉnh một website bán hàng bài bản. Bạn không cần cài thêm hay sửa chữa bất cứ thứ gì.
            </Text>
            
            <Box className="grid grid-cols-2 gap-3 mt-2">
              <Box className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                <Text bold size="small" className="text-gray-800 mb-1">Tối ưu chức năng bán hàng</Text>
                <Text size="xSmall" className="text-gray-600 whitespace-normal break-words">Đầy đủ tính năng bán hàng và giao diện giúp khách hàng tin tưởng, ra quyết định mua hàng</Text>
              </Box>
              <Box className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                <Text bold size="small" className="text-gray-800 mb-1">Tối ưu SEO</Text>
                <Text size="xSmall" className="text-gray-600 whitespace-normal break-words">Tốc độ load trang nhanh, bảo mật cao, tối ưu SEO theo chuẩn mới nhất của Google.</Text>
              </Box>
              <Box className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                <Text bold size="small" className="text-gray-800 mb-1">Nội dung chất lượng</Text>
                <Text size="xSmall" className="text-gray-600 whitespace-normal break-words">Nội dung mới, viết tự nhiên, 100% unique. Nội dung đẩy mạnh thương hiệu và phục vụ bán hàng.</Text>
              </Box>
              <Box className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                <Text bold size="small" className="text-gray-800 mb-1">Giao diện thân thiện</Text>
                <Text size="xSmall" className="text-gray-600 whitespace-normal break-words">Giao diện chuyên nghiệp, đảm bảo tính mỹ thuật, tối ưu trên nhiều thiết bị.</Text>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* PHẦN 5: TÍNH NĂNG & BẢNG GIÁ */}
        <Box className="p-4 bg-white mb-2 shadow-sm">
           <Text size="large" bold className="text-orange-600 mb-4 text-center">GÓI DỊCH VỤ THIẾT KẾ WEBSITE</Text>
           
           <Box className="bg-blue-50 p-4 rounded-xl border border-blue-200 mb-6 relative overflow-hidden">
             <Box className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">HOT</Box>
             <Text size="large" bold className="text-blue-800 mb-1">Gói Thiết kế Website</Text>
             <Text size="small" className="text-blue-600 mb-3">Giải pháp lâu dài cho thương hiệu</Text>
             <Text size="xLarge" bold className="text-orange-600 mb-4">10 triệu đồng</Text>
             <ul className="text-gray-700 text-sm space-y-2 mb-4 list-disc pl-5">
               <li>Thiết kế theo mẫu có sẵn</li>
               <li>Tặng kèm tên miền và Hosting (Gói host trên 20GB, băng thông vô hạn)</li>
               <li>Tối ưu SEO toàn diện</li>
               <li>10 bài viết sản phẩm & 10 bài viết tin tức</li>
               <li>Gói bảo mật SSL</li>
             </ul>
             <Button className="w-full bg-blue-600 text-white font-bold rounded-lg shadow-sm">Chọn gói này</Button>
           </Box>

           <Text size="large" bold className="text-gray-800 mb-4">Các gói chăm sóc Website</Text>
           <Box className="flex flex-col gap-3">
             <Box className="border border-gray-200 p-3 rounded-xl bg-gray-50">
               <Text bold className="text-gray-800">Gói Khởi nghiệp - 3 triệu/tháng</Text>
               <Text size="small" className="text-gray-600">Viết 10-15 bài, Tối ưu SEO cơ bản</Text>
             </Box>
             <Box className="border border-gray-200 p-3 rounded-xl bg-gray-50">
               <Text bold className="text-gray-800">Gói Doanh nghiệp - 5 triệu/tháng</Text>
               <Text size="small" className="text-gray-600">Viết 15-30 bài, SEO cơ bản, Thêm banner</Text>
             </Box>
             <Box className="border border-gray-200 p-3 rounded-xl bg-gray-50">
               <Text bold className="text-gray-800">Gói SEO từ khóa - 10 triệu/tháng</Text>
               <Text size="small" className="text-gray-600">Viết 20-35 bài, SEO cơ bản, Thêm banner, Tặng 3 video</Text>
             </Box>
           </Box>
           <Text size="xSmall" className="text-red-500 italic mt-3 text-center">Lưu ý: giá trên chưa bao gồm tên miền và thuế VAT</Text>
        </Box>

        {/* PHẦN 6: CAM KẾT */}
        <Box className="p-4 bg-blue-50 border-t border-blue-100">
           <Text size="large" bold className="text-blue-800 mb-4 text-center">Cam kết dịch vụ tại AZMedia</Text>
           <Box className="grid grid-cols-2 gap-3">
              <Box className="bg-white p-3 rounded-lg shadow-sm">
                 <Icon icon="zi-check-circle" className="text-green-500 mb-1" />
                 <Text size="small" bold className="mb-1">Bảo hành trọn đời</Text>
                 <Text size="xSmall" className="text-gray-600 whitespace-normal break-words">Khắc phục sự cố, khách muốn thay đổi chi tiết giao diện</Text>
              </Box>
              <Box className="bg-white p-3 rounded-lg shadow-sm">
                 <Icon icon="zi-shield-solid" className="text-blue-500 mb-1" />
                 <Text size="small" bold className="mb-1">Bảo mật cao</Text>
                 <Text size="xSmall" className="text-gray-600 whitespace-normal break-words">Cài sẵn chương trình bảo mật Wordfence bản quyền</Text>
              </Box>
              <Box className="bg-white p-3 rounded-lg shadow-sm">
                 <Icon icon="zi-star-solid" className="text-yellow-500 mb-1" />
                 <Text size="small" bold className="mb-1">Giao diện tối ưu SEO</Text>
                 <Text size="xSmall" className="text-gray-600 whitespace-normal break-words">Code chuẩn SEO, chỉ cần viết bài theo hướng dẫn</Text>
              </Box>
              <Box className="bg-white p-3 rounded-lg shadow-sm">
                 <Icon icon="zi-group" className="text-orange-500 mb-1" />
                 <Text size="small" bold className="mb-1">Hỗ trợ Marketing</Text>
                 <Text size="xSmall" className="text-gray-600 whitespace-normal break-words">Tư vấn định hướng chiến lược miễn phí, tặng tài liệu</Text>
              </Box>
           </Box>
        </Box>

      </Box>

      {/* FIXED BUTTON BOTTOM */}
      <Box className="fixed bottom-0 left-0 right-0 p-3 bg-white border-t border-gray-200 z-50">
         <Button className="w-full bg-orange-600 text-white font-bold py-3 rounded-full shadow-lg active:bg-orange-700">
            LIÊN HỆ TƯ VẤN NGAY
         </Button>
      </Box>
    </Page>
  );
};

export default ServiceWebDesign;