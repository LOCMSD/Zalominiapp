import React from "react";
import { Page, Header, Box, Text, Button, Icon } from "zmp-ui";

const contact = {
  phone: "0968.825.068",
  tel: "0968825068",
  email: "azmedia.com.vn@gmail.com",
  location: "47 Mai Am, P. Thuận Phước, Q. Hải Châu, TP Đà Nẵng",
};

const courses = {
  websiteAdmin: {
    header: "Quản trị Website",
    title: "Khóa học quản trị nội dung Website",
    subtitle: "Khóa học quản trị nội dung Website tại Học viện đào tạo và nghiên cứu thực chiến hệ thống AZMEDIA – Đà Nẵng",
    banner: "https://azmedia.com.vn/wp-content/uploads/2021/03/quan-tri-Web-AZ-MEDIA.jpg",
    gallery: [
      { src: "https://azmedia.com.vn/wp-content/uploads/2021/03/quan-tri-Web-AZ-MEDIA.jpg", caption: "Banner khóa học quản trị nội dung Website" },
      { src: "https://azmedia.com.vn/wp-content/uploads/2021/03/chuyen-gia-nguyen-thanh-truc.jpg", caption: "Chuyên gia Nguyễn Thành Trực" },
      { src: "https://azmedia.com.vn/wp-content/uploads/2021/03/a-Quang-600x600.jpg", caption: "Chuyên gia Lê Đình Quang" },
      { src: "https://azmedia.com.vn/wp-content/uploads/2021/03/VC-1-1024x768.jpg", caption: "Hình ảnh lớp học tại AZ Media" },
      { src: "https://azmedia.com.vn/wp-content/uploads/2021/03/khoa-hoc-1-1024x1024.jpg", caption: "Hoạt động đào tạo thực chiến" },
    ],
    sections: [
      {
        title: "Vì sao nên học Khóa học quản trị nội dung Website?",
        paragraphs: [
          "Quản trị web là điều dễ dàng với những kỹ thuật viên lập trình, bạn chỉ mất 15 phút nghe qua thì có thể quản trị một website. Nhưng để làm tốt vai trò của một quản trị viên, mang lại giá trị cho doanh nghiệp thì điều không phải dễ.",
        ],
      },
      {
        title: "1. MỤC TIÊU KHOÁ HỌC",
        paragraphs: [
          "Khóa học quản trị website khai giảng liên tục dành cho sinh viên hoặc các chủ doanh nghiệp muốn tự mình chỉnh sửa nội dung giao diện bố cục website theo ý muốn của mình, tự SEO các từ khóa lên Top Google, tự tay thiết kế banner theo phong cách riêng để quảng bá sản phẩm.",
        ],
      },
      {
        title: "2. ĐỐI TƯỢNG THAM GIA:",
        bullets: [
          "Bạn theo học CNTT, kế toán, quản trị doanh nghiệp…đi làm liên quan đến lĩnh vực công nghệ thông tin?",
          "Muốn tìm môi trường làm việc theo đúng chuyên ngành? cần biết để quản lý Website cho hiệu quả.",
          "Cần học hỏi kinh nghiệm về chuyên ngành.",
          "Đang kinh doanh có website nhưng quản trị không hiệu quả, không biết cách đăng tin hiệu quả, chỉnh sửa theo ý muốn của mình?",
          "Đã có website, đang cần học để tự chỉnh sửa nâng cấp website của bạn theo ý tưởng riêng.",
          "Muốn chủ động thay đổi chỉnh sửa website của mình về bố cục giao diện, hình ảnh, màu sắc…",
        ],
      },
      {
        title: "3. NỘI DUNG KHÓA HỌC QUẢN TRỊ WEB",
        paragraphs: [
          "Tổng thời lượng: 5 buổi: Tuỳ theo tiếp nhận và yêu cầu của học viên trong chương trình đào tạo",
          "Nội dung chi tiết sẽ nhận trong buổi học của Giảng viên bằng Slide, file words, bài giảng, trình chiếu máy…",
        ],
        bullets: [
          "Buổi 1: Quản trị nội dung website viết trên tất cả các ngôn ngữ lập trình như PHP, ASP.net, các Mã nguồn mở, Framework. Biết cách thể hiện nội dung để đẩy từ khóa tìm kiếm lên google và các công cụ tìm kiếm",
          "Buổi 2: Biết cách tối ưu website (SEO onpage và offpage), đưa từ khóa của trang lên TOP các công cụ tìm kiếm. Biết cách vẽ các banner, chỉnh sửa ảnh, video cho nội dung website, chỉnh sửa bố cục website theo ý tưởng của bạn",
          "Buổi 3: Hiểu rõ những vấn đề cơ bản và chuyên sâu về công việc của người quản trị web. Biết cách đăng tin, SEO truyền thông hiệu quả trong nội dung website.",
          "Buổi 4: Biết cách tạo quảng cáo Google, Facebook. Làm việc với hosting và các kiến thức về bảo mật website",
          "Buổi 5: Ôn tập và hỏi đáp, hỗ trợ bảo hành, cấp chứng nhận hoàn thành khoá",
        ],
      },
      {
        title: "4. LỢI ÍCH NHẬN ĐƯỢC CỦA HỌC VIÊN",
        subtitle: "KẾT THÚC KHÓA HỌC QUẢN TRỊ WEBSITE BẠN SẼ LÀM ĐƯỢC GÌ",
        bullets: [
          "Nắm vững các khái niệm liên quan đến thiết kế website",
          "Hiểu rõ về Internet",
          "Cách vận hành và nắm rõ vai trò của 1 quản trị viên, mang lại giá trị cho doanh nghiệp mà bạn làm.",
          "Biết cách SEO các từ khóa lên TOP google",
          "Biết cách quản trị Website trên tất cả các ngôn ngữ",
          "Được đào tạo trở thành một người quản trị web, hiểu rõ về công việc bạn đang làm.",
          "Được định hướng rõ về mục tiêu và công việc sau khi ra trường(sinh viên), là hành trang vững chắc.",
        ],
      },
      {
        title: "6. CHƯƠNG TRÌNH ĐÀO TẠO VÀ HỌC PHÍ",
        bullets: [
          "Thời gian: Ca ngày 8h- 14h và Ca tối: 7h (Mỗi ca học từ 2 – 3 tiếng)",
          "Địa điểm: 84 Nguyễn Hữu Dật, Đà Nẵng",
          "Hình thức học: Offline tại phòng đào tạo công ty hệ thống AZ: Đà Nẵng, và các tỉnh thành có chi nhánh và ONLINE nền tảng Zoom trực tuyến học bất cứ đâu",
          "Học phí: 4.999.000/ khoá + ưu đãi đăng kí nhóm KM: 300K/HV và bảo hành hỗ trợ 6 tháng học lại MIỄN PHÍ và hỗ trợ cập nhật trọn đời khoá học",
        ],
      },
    ],
  },
  seo: {
    header: "SEO Thực Chiến",
    title: "Khóa học SEO Thực Chiến",
    subtitle: "Tối ưu Website - Nội dung hấp dẫn Google - Tăng thứ hạng tìm kiếm",
    banner: "https://azmedia.com.vn/wp-content/uploads/2019/08/seo-search-engine-optimization-concept.jpg",
    gallery: [
      { src: "https://azmedia.com.vn/wp-content/uploads/2019/08/seo-search-engine-optimization-concept.jpg", caption: "Minh họa tối ưu SEO và công cụ tìm kiếm" },
      { src: "https://azcoach.vn/wp-content/uploads/2019/08/lop-hoc-azcoach-1.jpg", caption: "Không gian lớp học SEO thực chiến" },
      { src: "https://azcoach.vn/wp-content/uploads/2019/08/lop-hoc-azcoach-2.jpg", caption: "Học viên thực hành tại lớp" },
      { src: "https://azcoach.vn/wp-content/uploads/2019/08/lop-hoc-azcoach-3.jpg", caption: "Giảng viên hướng dẫn nội dung SEO" },
      { src: "https://azcoach.vn/wp-content/uploads/2019/08/lop-hoc-azcoach-4.jpg", caption: "Buổi đào tạo SEO tại AZ Media" },
      { src: "https://azcoach.vn/wp-content/uploads/2019/08/lop-hoc-azcoach-5.jpg", caption: "Học viên trao đổi trong khóa học" },
      { src: "https://azcoach.vn/wp-content/uploads/2019/08/lop-hoc-azcoach-6.jpg", caption: "Thực hành tối ưu website" },
      { src: "https://azcoach.vn/wp-content/uploads/2019/08/lop-hoc-azcoach-7.jpg", caption: "Hoạt động học tập tại lớp" },
      { src: "https://azcoach.vn/wp-content/uploads/2019/08/lop-hoc-azcoach-8.jpg", caption: "Lớp học SEO thực chiến" },
    ],
    sections: [
      {
        title: "SEO Thực Chiến là khóa học được thiết kế dành cho những bạn chưa biết hoặc đã có am hiểu cơ bản về SEO nâng cao kinh nghiệm thực tế",
      },
      {
        title: "Vì sao bạn nên chọn khóa học SEO Thực Chiến?",
        paragraphs: [
          "Trong thời đại kinh tế 4.0 Quảng cáo Facebook và Google Adwords được xem là hai dạng quảng cáo tiếp thị nhanh chóng, thì SEO chính là một cuộc chiến dài hạn, mang tính bền vững tạo nên tên tuổi lâu dài cho của thương hiệu của bạn.",
          "Tuy nhiên, hơn 90% người dùng Internet tìm kiếm thông tin trước khi mua hàng. Website xuất hiện trên trang 1 kết quả tìm kiếm, giống như việc bạn xuất hiện trước mắt khách hàng khi họ có nhu cầu mua hàng thực sự.",
        ],
      },
      {
        title: "Vậy làm thế nào để Website của bạn lên Top tìm kiếm của Google?",
        bullets: [
          "Nội dung website tập trung về một chủ đề",
          "Lựa chọn đúng từ khóa",
          "Tối ưu hóa các thẻ Tiêu đề, thẻ Mô tả, thẻ Từ khóa",
          "Tối ưu hóa nội dung văn bản và hình ảnh phù hợp với từ khóa của bài viết đó",
          "Tối ưu hóa các liên kết và tương cường chia sẻ qua các vệ tinh",
        ],
      },
      {
        title: "Hãy học ngay khóa học SEO thực chiến của AZ COACH để biết cách tối ưu Website nhanh chóng",
      },
      {
        title: "Lợi ích từ khóa học SEO thực chiến này là gì?",
        bullets: [
          "Được chuyên gia Marketing Online giảng dạy từ kinh nghiệm thực chiến",
          "Có được những kiến thức tổng quan về SEO Website",
          "Biết cách xây dựng chiến lược SEO hiệu quả",
          "Tối ưu và On-Page Tối ưu On-site dễ dàng",
          "Tự thực hiện kế hoạch SEO Facebook, SEO Youtube",
          "Đưa từ khóa dài, ngắn lên top Google nhanh chóng",
          "Đặc biệt được các chuyên gia của AZ COACH tư vấn hỗ trợ sau buổi học",
        ],
      },
      {
        title: "bạn nhận được gì từ khóa học này?",
        bullets: [
          "Khóa học SEO thực chiến của AZ MEDIA sẽ giúp bạn biết cách chọn được những từ khóa có lợi nhuận cao.",
          "Biết tối ưu website và nội dung hấp dẫn Google, từ đó có được thứ hạng cao khi tìm kiếm",
          "Có thêm nhiều khách hàng truy cập vào website và doanh số tăng lên từ 20 % đến 200%.",
          "Đặc biệt bạn sẽ có cơ hội được tham gia vào Cộng đồng SEO của AZ MEDIA nơi quy tụ cộng đồng SEOer lớn nhất ở khu vực Cần Thơ.",
          "Sau khóa học SEO thực chiến của AZ MEDIA chúng tôi sẽ giúp bạn thay đổi toàn bộ suy nghĩ về SEO một cách rõ rệt",
        ],
      },
      {
        title: "Ai nên tham gia khóa học?",
        bullets: [
          "Các chủ doanh nghiệp muốn phát triển thương hiệu kinh doanh trên Website",
          "Nhân viên bộ phận Marketing/PR của Doanh nghiệp",
          "Các chủ cơ sở kinh doanh nhỏ đang có ý định quảng bá sản phẩm trên Website",
          "Các bạn kinh doanh trên Mạng (Bán hàng thời trang, mỹ phẩm, sản phẩm số, đào tạo, dịch vụ vé máy bay, nhà hàng, …",
          "Các bạn có niềm đam mê SEO Top Google mà không biết bắt đầu từ đâu",
        ],
      },
    ],
  },
  youtube: {
    header: "Video Youtube",
    title: "Video Marketing Kênh Youtube",
    subtitle: "Khóa học Video Marketing Kênh Youtube cung cấp cho học viên những kiến thức cơ bản và nâng cao, giúp doanh nghiệp quảng bá sản phẩm tới người tiêu dùng một cách tốt nhất.",
    banner: "https://azmedia.com.vn/wp-content/uploads/2019/08/video-marketing.jpg",
    gallery: [
      { src: "https://azmedia.com.vn/wp-content/uploads/2019/08/video-marketing.jpg", caption: "Minh họa Video Marketing" },
      { src: "https://azcoach.vn/wp-content/uploads/elementor/thumbs/lop-hoc-azcoach-1-obodlt001z2dulnjhx8hhfltm51p0ylrdiqoc7pyu8.jpg", caption: "Không gian lớp học Video Marketing" },
      { src: "https://azcoach.vn/wp-content/uploads/elementor/thumbs/lop-hoc-azcoach-2-obodluvofn4yhtkt6y1qmf4qswsfgct81s1narn6hs.jpg", caption: "Học viên tham gia buổi học" },
      { src: "https://azcoach.vn/wp-content/uploads/elementor/thumbs/lop-hoc-azcoach-3-obodlwry9p70zgig19eyjobdpfrvd0z83fw0iqg1qk.jpg", caption: "Giảng viên chia sẻ kiến thức video" },
      { src: "https://azcoach.vn/wp-content/uploads/elementor/thumbs/lop-hoc-azcoach-4-obodlynnj36l5ecclnptgx27bnhrkk5rqk8yhlcoqk.jpg", caption: "Buổi đào tạo tại AZ Media" },
      { src: "https://azcoach.vn/wp-content/uploads/elementor/thumbs/lop-hoc-azcoach-5-obodm0jcuy9hax9yl7gbgnuxx6ygouci5eevwkm0qk.jpg", caption: "Học viên thực hành nội dung video" },
      { src: "https://azcoach.vn/wp-content/uploads/elementor/thumbs/lop-hoc-azcoach-6-obodm2f2awcp5x75pkn2ifnkhbif95ktm23iedjfn4.jpg", caption: "Hoạt động học tập nhóm" },
      { src: "https://azcoach.vn/wp-content/uploads/elementor/thumbs/lop-hoc-azcoach-7-obodm4bkwji3b090r4yygdl75o9xzovajwxxg6z3qk.jpg", caption: "Thực hành triển khai Video Marketing" },
      { src: "https://azcoach.vn/wp-content/uploads/elementor/thumbs/lop-hoc-azcoach-8-obodm67tj6ljo6twwiqkkd5troyuzk2itzvkgks6io.jpg", caption: "Lớp học Video Marketing" },
    ],
    sections: [
      {
        title: "Tham gia khóa học Video Marketing của AZ MEDIA để bắt kịp xu hướng số",
      },
      {
        title: "Vì sao các Marketer nên học Video Marketing?",
        paragraphs: [
          "Bạn hiểu rằng, video đóng vài trò đặc biệt quan trọng trong quảng cáo thương hiệu và sản phẩm nhưng kỹ năng mà bạn có không thể tạo ra một video đảm bảo tiêu chuẩn kỹ thuật cũng như không thể truyền tải toàn bộ thông điệp mà bạn muốn gửi tới khách hàng?",
          "Chính vì vậy, bạn muốn tham gia một khoá đào tạo Video Marketing để giúp bạn hiểu, đánh giá được những đoạn clip hay, chân thực, sắc nét và quan trọng để gây sự chú ý của khách hàng.",
          "Tại AZ MEDIA, chúng tôi cung cấp dịch vụ đào tạo thiết kế video quảng cáo, giúp bạn nâng cao kỹ năng của mình, từ đó đạt được mục tiêu đề ra trong quảng cáo và truyền bá sản phẩm tới người tiêu dùng.",
        ],
      },
      {
        title: "Sự cần thiết của video quảng cáo trong Marketing",
        paragraphs: [
          "Kết quả nghiên cứu thực tế cho thấy:",
        ],
        bullets: [
          "Một bài quảng cáo video có mức độ thành công nhiều hơn 85% so với những bài giới thiệu thông thường",
          "Video quảng cáo giúp giảm thiểu từ 3 đến 5 lần chi phí so với những tấm hình quảng cáo.",
        ],
      },
      {
        title: "Lợi ích của khoá học Video Marketing",
        bullets: [
          "Phát triển chiến dịch quảng bá sản phẩm một cách hiệu quả nhất đến với người dùng.",
          "Trang bị nền tảng tư duy, kiến thức thẩm mỹ, tính sáng tạo trong thiết kế video nói riêng và Marketing nói chung",
          "Mở rộng cơ hội tìm việc làm cũng như nâng cao mức lương cho bản thân",
          "Nếu bạn đã có sẵn kỹ năng content thì khoá học làm video sẽ giúp bạn kết hợp hài hoà giữa bài viết và nội dung video, từ đó thúc đẩy hành vi mua hàng của người xem.",
          "Học viên được nâng cao trình độ làm video, nắm vững kỹ năng tạo hiệu ứng, chèn nội dung",
          "Khoá học kết hợp giữa lý thuyết và thực hành, giúp học viên lĩnh hội kiến thức một cách hiệu quả nhất.",
          "Các buổi giao lưu, gặp gỡ với những chuyên gia sẽ giúp người học cải thiện kiến thức bản thân",
          "…và nhiều kỹ năng khác",
        ],
      },
      {
        title: "Nội dung chương trình học",
        paragraphs: [
          "Trong khoá học Video Marketing tại AZ COACH, học viên sẽ trải qua 3 chương trình đào tạo chính gồm: Video Marketing phù hợp với xu hướng 4.0, Kiếm tiền trên Youtube, Bán hàng trên kênh Youtube.",
        ],
        bullets: [
          "Buổi 1: Video Youtube Marketing phù hợp với xu hướng 4.0. Tầm quan trọng của Youtube trong thời đại 4.0. Tối ưu Kênh Youtube và ứng dụng của Youtube Marketing. Nắm vững quy trình xây dựng, triển khai chiến dịch Video Marketing.",
          "Buổi 2: Kiếm tiền trên Youtube. Hiểu rõ các cơ chế hoạt động, kiếm tiền trên Youtube. Làm chủ kỹ thuật quay phim, cắt ghép, chỉnh sửa video. Seo trên Youtube, thủ thuật tăng Traffic, xây dựng kịch bản.",
          "Buổi 3: Bán hàng trên Kênh Youtube. Nghiên cứu thị trường. Lựa chọn sản phẩm. Xây dựng hệ thống. Triển khai bán hàng trên Youtube",
        ],
      },
      {
        title: "Ai nên tham gia khóa học?",
        bullets: [
          "Doanh nghiệp kinh doanh Online, muốn nâng cao các chiến dịch quảng bá sản phẩm, dịch vụ của công ty mình.",
          "Dân Marketing muốn làm video, làm chủ các công cụ sản xuất Video chuyên nghiệp",
          "Các bạn trẻ có khát khao khởi nghiệp muốn bắt đầu với kiếm tiền Youtube",
          "Tất cả những đối tượng có đam mê bán hàng online không giới hạn độ tuổi, trình độ chuyên môn.",
          "Hay là…bạn muốn học thêm công cụ mới về làm video Marketing!",
        ],
      },
    ],
  },
  googleAds: {
    header: "Google Ads",
    title: "Khóa học Google Ads nâng cao",
    subtitle: "THÔNG TIN KHÓA HỌC “GOOGLE ADS CƠ BẢN”",
    banner: "https://www.gstatic.com/images/branding/product/2x/ads_96dp.png",
    compactHeroImage: true,
    gallery: [
      { src: "https://www.gstatic.com/images/branding/product/2x/ads_96dp.png", caption: "Biểu tượng Google Ads" },
      { src: "https://azmedia.com.vn/wp-content/uploads/2021/03/chuyen-gia-nguyen-thanh-truc.jpg", caption: "Chuyên gia Nguyễn Thành Trực" },
      { src: "https://azmedia.com.vn/wp-content/uploads/2021/03/a-Quang-600x600.jpg", caption: "Chuyên gia Lê Đình Quang" },
      { src: "https://azmedia.com.vn/wp-content/uploads/2021/03/VC-1-1024x768.jpg", caption: "Hình ảnh lớp học Google Ads" },
      { src: "https://azmedia.com.vn/wp-content/uploads/2021/03/khoa-hoc-1-1024x1024.jpg", caption: "Hoạt động đào tạo tại AZ Media" },
    ],
    sections: [
      {
        title: "GOOGLE ADS LÀ GÌ? VÀ NHỮNG LỢI THẾ TỪ GOOGLE ADS MANG LẠI",
        paragraphs: [
          "Google Ads hay còn gọi là Google Adwords là hệ thống quảng cáo của công cụ tìm kiếm lớn nhất thế giới, Google. Khi đặt quảng cáo, tên miền Website của bạn sẽ được hiển thị trên trang tìm kiếm của Google khi có người sử dụng internet tìm kiếm từ khóa phù hợp theo gói từ khóa mà bạn đã chọn trước.",
        ],
      },
      {
        title: "Vì sao nên học Khóa học Google Ads nâng cao?",
        paragraphs: [
          "Với những lợi thế AZ MEDIA đã chia sẻ phía trên, khóa học “Google Ads cơ bản” là khóa học hàng đầu trong quá trình phát triển thương hiệu, đẩy mạnh doanh số.",
        ],
      },
      {
        title: "Những lợi thế từ Google:",
        bullets: [
          "Trang tìm kiếm hàng đầu trên thế giới",
          "Thương hiệu internet lớn nhất thế giới",
          "Sở hữu trí tuệ nhân tạo thông minh nhất thế giới",
          "Hệ thống Banner quảng cáo phủ khắp các Website toàn cầu",
          "… và dĩ nhiên, Google Ads cũng là công cụ quảng cáo trực tuyến hàng đầu trên thế giới",
        ],
      },
      {
        title: "1. NHỮNG AI NÊN THAM GIA KHÓA HỌC GOOGLE ADS",
        bullets: [
          "Chủ shop, chủ doanh nghiệp, chủ spa, quán cafe,… đang kinh doanh theo cách truyền thống, muốn ứng dụng kênh Google Ads để cải thiện doanh số",
          "Nhân viên văn phòng, nhân viên kinh doanh, nhân viên Marketing,… muốn mở rộng nâng cao chuyên môn, phát triển kênh bán hàng trên Google",
          "Nhân viên phụ trách truyền thông, marketing của các công ty có dự kiến phát triển kênh Google Ads để mở rộng thị phần khách hàng",
          "Nhà điều hành, lãnh đạo muốn biết cách quản lý công việc nhân viên đang triển khai hoặc muốn tìm hướng đi mới cho doanh nghiệp",
          "Cá nhân, sinh viên,.. muốn tìm hiểu sâu hơn về nghề “Marketing Online” đang rất hot và nhu cầu nhân sự ngành “Marketing Online” của các công ty đang rất cao",
        ],
      },
      {
        title: "2. LỢI ÍCH TỪ KHÓA HỌC GOOGLE ADS LÀ GÌ?",
        bullets: [
          "Nhắm đúng đối tượng người dùng internet quan tâm đến sản phẩm của bạn",
          "Hệ thống quảng cáo với các công cụ thông minh mang lại hiểu quả cực cao",
          "Biết cách cài đặt chiến dịch quảng cáo",
          "Đọc hiểu số liệu về chiến dịch quảng cáo đang hoạt động",
          "Tiết kiệm tối đa chi phí",
          "Được tham gia Group cộng đồng Khởi nghiệp của AZ MEDIA",
          "Được chuyên gia từ HCM với hơn 8 năm kinh nghiệm trực tiếp giảng dạy",
          "Tiếp thị khách hàng tiềm năng nhanh chóng",
        ],
      },
      {
        title: "4. LỊCH KHAI GIẢNG",
        bullets: [
          "Thời gian học: Sáng: 8h – 11h, Chiều: 14h – 17h, Tối: 19h – 21h",
          "Địa điểm học: 47 Mai Am, P. Thuận Phước, Q. Hải Châu, TP Đà Nẵng.",
        ],
      },
    ],
  },
  facebook: {
    header: "Facebook Nâng Cao",
    title: "Khóa Facebook nâng cao",
    subtitle: "THÔNG TIN KHÓA HỌC “FACEBOOK QUẢNG CÁO NÂNG CAO”",
    banner: "https://azmedia.com.vn/wp-content/uploads/2019/08/xu-huong-facebook-marketing.jpg",
    gallery: [
      { src: "https://azmedia.com.vn/wp-content/uploads/2019/08/xu-huong-facebook-marketing.jpg", caption: "Minh họa xu hướng Facebook Marketing" },
      { src: "https://azmedia.com.vn/wp-content/uploads/2021/03/chuyen-gia-nguyen-thanh-truc.jpg", caption: "Chuyên gia Nguyễn Thành Trực" },
      { src: "https://azmedia.com.vn/wp-content/uploads/2021/03/a-Quang-600x600.jpg", caption: "Chuyên gia Lê Đình Quang" },
      { src: "https://azmedia.com.vn/wp-content/uploads/2021/03/VC-1-1024x768.jpg", caption: "Hình ảnh lớp học Facebook nâng cao" },
      { src: "https://azmedia.com.vn/wp-content/uploads/2021/03/khoa-hoc-1-1024x1024.jpg", caption: "Hoạt động đào tạo Facebook Ads" },
    ],
    sections: [
      {
        title: "1. VẤN ĐỀ CỦA BẠN",
        bullets: [
          "Không biết cách đặt chính xác đối tượng mục tiêu",
          "Nội dung bài quảng cáo không kích thích người mua hàng",
          "Facebook thay đổi liên tục thuật toán",
          "Chưa biết luật chơi của Facebook, tài khoản hay bị khóa",
          "Không biết chi phí tối ưu, giá thầu tăng cao làm giảm ngân sách",
        ],
        paragraphs: [
          "==> Đừng tự mày mò vào việc mua sắm quảng cáo nữa, tại AZ MEDIA, chúng tôi luôn đặt mình vào hoàn cảnh của khách hàng để tìm ra những giải pháp tối ưu nhất hỗ trợ cho cá nhân, doanh nghiệp ứng dụng kênh Facebook đẩy mạnh doanh số, lan tỏa thương hiệu nhanh hơn bao giờ hết.",
        ],
      },
      {
        title: "2. VÌ SAO BÊN NÊN HỌC KHÓA “FACEBOOK NÂNG CAO”?",
        paragraphs: [
          "Hiện nay, số người sử dụng đạt mốc hơn 2 tỷ đồng, trong đó Việt Nam có hơn 60 triệu người sử dụng kênh Facebook, và con số này sẽ ngày càng gia tăng. Đặc biệt là những người sử dụng mạng xã hội hiện nay ngày càng ưa chuộng việc mua – bán qua mạng.",
          "=> Khóa học “Quảng cáo Facebook nâng cao” tại AZ MEDIA sẽ giúp bạn nắm vững kỹ năng chạy quảng cáo Facebook, cá nhân & doanh nghiệp đạt được hiệu quả doanh thu một cách phá vỡ.",
        ],
      },
      {
        title: "3. LỢI ÍCH CÓ TỪ KHÓA HỌC",
        bullets: [
          "Được chuyên gia Marketing Online giảng dạy từ kinh nghiệm thực chiến",
          "Biết cách phát triển, quản lý Fanpage hàng triệu like",
          "Thành thạo các tính năng của Fanpage, hiểu rõ luật chơi của Facebook",
          "Tự chạy quảng cáo quảng cáo, đặt Target chính xác, tối ưu chi phí hiệu quả",
          "Build cộng đồng trên facebook, tạo lâu dài thương hiệu",
          "Lớp học có đủ thiết bị trang và sách vở môi trường, không gian để các thành viên học tập có thể tiếp tục nhanh chóng",
          "Đã học kiến thức vận dụng ngay trên lớp, thực thi trên dự án chính của mình.",
          "Được tư vấn, hỗ trợ của chuyên gia ở cuối buổi học",
          "Kỹ năng chốt sale đỉnh cao trên inbox comment",
          "… And many other business number of thủ thuật",
        ],
      },
      {
        title: "4. ĐỐI TƯỢNG THAM GIA KHÓA HỌC",
        bullets: [
          "Chủ doanh nghiệp muốn phá vỡ doanh số trên thị trường người dùng trực tuyến",
          "Chủ cửa hàng muốn tăng thêm thu nhập bằng Facebook bán hàng",
          "Nhân viên kinh doanh, nhân viên môi trường muốn tìm kiếm khách hàng trên mạng xã hội",
          "Giám đốc, trưởng phòng kinh doanh muốn cập nhật kiến thức để tăng thêm số doanh nghiệp",
          "Bạn trẻ mong muốn khởi động nghiệp vụ trên Facebook vì đây là kết quả phương pháp, ít cần nhất",
        ],
      },
      {
        title: "6. LỊCH KHAI GIẢNG",
        bullets: [
          "Lịch khai giảng tháng 04: Ngày 10/04/2021",
          "Học thời gian: Sáng: 8h – 11h, Chiều: 14h – 17h",
          "Địa điểm học: Số 47 Mai Am, p. Thuận Phước, Q. Hải Châu, TP Đà Nẵng",
        ],
      },
    ],
  },
};

const BulletList = ({ items }) => (
  <Box className="flex flex-col gap-3">
    {items.map((item) => (
      <Box key={item} className="flex items-start gap-3">
        <Box className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-orange-100">
          <Icon icon="zi-check" className="text-sm text-orange-600" />
        </Box>
        <Text size="small" className="leading-snug text-gray-700">
          {item}
        </Text>
      </Box>
    ))}
  </Box>
);

const CourseImage = ({ src, alt, compact = false }) => (
  <Box className={compact ? "bg-white p-4" : "bg-white"}>
    <img
      src={src}
      alt={alt}
      className={compact ? "h-20 w-20 rounded-lg object-contain shadow-sm" : "w-full h-auto object-contain"}
      onError={(event) => {
        event.currentTarget.style.display = "none";
      }}
    />
  </Box>
);

const MediaGallery = ({ images = [] }) => {
  if (!images.length) {
    return null;
  }

  return (
    <Box className="mt-2 bg-white p-4 shadow-sm">
      <Text bold className="mb-3 text-gray-900">
        Hình ảnh trong khóa học
      </Text>
      <Box className="grid grid-cols-2 gap-3">
        {images.map((image, index) => (
          <Box key={image.src} data-media-item className="overflow-hidden rounded-lg border border-gray-100 bg-gray-50">
            <img
              src={image.src}
              alt={image.caption}
              className="h-32 w-full object-contain"
              loading="lazy"
              onError={(event) => {
                event.currentTarget.closest("[data-media-item]")?.remove();
              }}
            />
            <Text size="xxSmall" className="px-2 pb-2 text-center leading-snug text-gray-600">
              {image.caption}
            </Text>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

const Section = ({ section }) => (
  <Box className="mt-2 bg-white p-4 shadow-sm">
    <Text bold className="mb-3 text-gray-900">
      {section.title}
    </Text>
    {section.subtitle && (
      <Text size="small" bold className="mb-3 text-orange-600">
        {section.subtitle}
      </Text>
    )}
    {section.paragraphs?.map((paragraph) => (
      <Text key={paragraph} size="small" className="mb-3 leading-relaxed text-gray-700">
        {paragraph}
      </Text>
    ))}
    {section.bullets && <BulletList items={section.bullets} />}
  </Box>
);

const AdvancedCourseDetail = ({ courseKey }) => {
  const course = courses[courseKey];

  if (!course) {
    return null;
  }

  const callConsultant = () => {
    window.location.href = `tel:${contact.tel}`;
  };

  return (
    <Page className="bg-gray-100">
      <Header title={course.header} showBackIcon className="custom-az-header z-50" />
      <style>{`
        .custom-az-header { background: linear-gradient(90deg, #f68b1f 0%, #ffb366 100%) !important; color: white !important; }
        .custom-az-header i { color: white !important; }
      `}</style>

      <Box className="pb-24">
        <CourseImage src={course.banner} alt={course.title} compact={course.compactHeroImage} />

        <Box className="bg-orange-500 px-4 py-5 text-white">
          <Text size="small" className="mb-2 font-semibold uppercase text-orange-100">
            Lớp nâng cao
          </Text>
          <Text size="xLarge" bold className="mb-3 leading-tight text-white">
            {course.title}
          </Text>
          <Text size="small" className="leading-relaxed text-orange-50">
            {course.subtitle}
          </Text>
          <Button className="mt-4 bg-white text-orange-600" prefixIcon={<Icon icon="zi-call" />} onClick={callConsultant}>
            Liên hệ {contact.phone}
          </Button>
        </Box>

        {course.sections.map((section) => (
          <Section key={section.title} section={section} />
        ))}

        <MediaGallery images={course.gallery} />

        <Box className="mt-2 bg-orange-50 p-4 shadow-sm">
          <Text bold className="mb-3 text-orange-700">
            THÔNG TIN LIÊN HỆ ĐỂ ĐƯỢC TƯ VẤN & ĐĂNG KÝ
          </Text>
          <Text size="small" className="mb-2 leading-relaxed text-gray-700">
            Hotline/Zalo: {contact.phone}
          </Text>
          <Text size="small" className="mb-2 leading-relaxed text-gray-700">
            Email: {contact.email}
          </Text>
          <Text size="small" className="leading-relaxed text-gray-700">
            Địa chỉ: {contact.location}
          </Text>
        </Box>
      </Box>

      <Box className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-white p-3">
        <Button className="w-full bg-orange-600 py-3 font-bold text-white" prefixIcon={<Icon icon="zi-call" />} onClick={callConsultant}>
          Gọi ngay
        </Button>
      </Box>
    </Page>
  );
};

export default AdvancedCourseDetail;
