import React from "react";
import { Page, Header, Box, Text, Button, Icon } from "zmp-ui";

const bannerImage = new URL("../../assets/banner1-ledinhquang.jpg", import.meta.url).href;

const contact = {
  phone: "0968.825.068",
  tel: "0968825068",
  location: "Số 47 Mai Am, P. Thuận Phước, Q. Hải Châu, TP Đà Nẵng",
};

const opening = [
  "“Trong 5 – 10 năm nữa, bạn chỉ có thể có hai lựa chọn:",
  "Hoặc là kinh doanh cùng Internet",
  "Hoặc không kinh doanh nữa”",
  "Thị trường Interenet đang là “mỏ vàng” của cả thế giới. Tuy nhiên, để khai thác nó cần rất nhiều kiến thức, kỹ năng, thủ thuật điêu luyện. Và lớp học nghề Marketing Online của AZ COACH chính là “chìa khóa” để bạn chạm ngõ thành công, hội nhập thế giới Online.",
];

const universityText = [
  "62% sinh viên thất nghiệp sau khi tốt nghiệp các trường Đại học, Cao đẳng là con số khiến nhiều người phải nhìn lại về chất lượng đào tạo cũng như kỹ năng làm việc của cử nhân, kỹ sư ở nước ta.",
  "Theo thống kê của trường Đại học Khoa xã hội và Nhân văn, có tới 26.2% cử nhân đại học không có việc làm sau khi ra trường; 70.8% còn lại có việc làm nhưng chủ yếu là công việc trái nghề, và chỉ có 19% là được làm việc theo chuyên ngành mình học. Rõ ràng, Đại học là con đường cung cấp tri thức, nâng cánh ước mơ nhưng không phải là con đường duy nhất để làm giàu.",
];

const lessons = [
  "Buổi 1: Xây Dựng HÌnh Ảnh Thương HIệu Cá Nhân Trên Facebook",
  "Buổi 2: Content Seeding và Content chạy Ads quảng cáo",
  "Buổi 3: Chụp Ảnh sản phẩm",
  "Buổi 4: Video Marketing cho sản phẩm",
  "Buổi 5: Làm bài báo cáo – Tổng Kết",
];

const audiences = [
  "Sinh viên mới ra trường muốn học thêm kỹ năng về Marketing Online",
  "Bạn trẻ muốn định hướng theo nghề Marketing Online",
  "Nhân viên kinh doanh, nhân viên môi giới muốn tìm kiếm khách hàng trên mạng xã hội",
  "Bạn trẻ mong muốn khởi nghiệp trên Facebook vì đây phương án hiệu quả, ít cần vốn nhất",
];

const azBenefits = [
  {
    title: "Chuyên môn giỏi",
    desc: "Tại AZ MEIDA, toàn bộ giảng viên đều là những chuyên gia đầu ngành, đã có kinh nghiệm thực tế trong lĩnh vực Marketing Online và đã trải qua nhiều khoá đào tạo thực tế. Chúng tôi sẽ luôn đồng hành cùng học viên trong suốt quá trình học cũng như thực hành.",
  },
  {
    title: "Học được là làm được",
    desc: "Học viên sẽ được các chuyên gia cầm tay chỉ việc. Với chúng tôi, học phải đi đôi với hành. Do đó, tất cả các kiến thức sẽ được vận dụng một cách linh hoạt giúp học viên có thể tự xây dựng hệ thống bán hàng oline hoặc huấn luyện cho người khác.",
  },
  {
    title: "Hợp tác lâu dài",
    desc: "Học viên chính là nền tảng phát triển và thành công của họ chính là thành công của chúng tôi. Do đó, khi đã trở thành đối tác, chúng tôi không chỉ cùng bạn đề ra chiến lược phát triển Marketing hiệu quả mà còn chia sẻ cùng bạn những khó khăn trong suốt hành trình.",
  },
];

const commitments = [
  {
    title: "Học được, làm được",
    desc: "Học viên sẽ được giảng viên cầm tay chỉ việc để có thể thực hành ngay tại lớp. Bất cứ trình độ nào cũng đều có thể làm được.",
  },
  {
    title: "Tư vấn trong khóa học",
    desc: "Chuyên gia sẽ định hướng chiến lược phát triển phù hợp với dự án của học viên. Học viên sẽ luôn biết nên làm gì.",
  },
  {
    title: "Cập nhật kiến thức sau khóa học",
    desc: "Trong vòng 3 tháng sau khóa học, học viên có thể đến trung tâm để được cập nhật lại kiến thức miễn phí.",
  },
];

const experts = [
  {
    name: "Nguyễn Thành Trực",
    role: "Chuyên gia tư vấn",
    desc: "Hơn 8 năm kinh nghiệm trong tư vấn chiến lược doanh nghiệp, đào tạo Marketing online, bán hàng Facebook và huấn luyện NLP.",
    image: "https://azmedia.com.vn/wp-content/uploads/2021/03/chuyen-gia-nguyen-thanh-truc-300x300.jpg",
  },
  {
    name: "Lê Đình Quang",
    role: "Chuyên gia Marketing Online",
    desc: "Hơn 5 năm kinh nghiệm trong lĩnh vực Marketing Online, đào tạo và tư vấn cho hàng ngàn học viên cá nhân và doanh nghiệp phát triển trong lĩnh vực Marketing Online",
    image: "https://azmedia.com.vn/wp-content/uploads/2021/03/a-Quang-e1615439222236.jpg",
  },
  {
    name: "Phạm Quyết Thắng",
    role: "Chuyên gia Sale",
    desc: "Kinh nghiệm Sale với nhiều lĩnh vực đa dạng. Anh yêu thích được truyền đạt kiến thức và kinh nghiệm lại các bạn trẻ về kiến thức và kỹ năng Sale",
    image: "https://azmedia.com.vn/wp-content/uploads/2019/08/Thắng-11-1.jpg",
  },
];

const galleryImages = [
  { src: bannerImage, caption: "Banner chiêu sinh khóa học Marketing Online" },
  { src: "https://azmedia.com.vn/wp-content/uploads/2021/03/chuyen-gia-nguyen-thanh-truc.jpg", caption: "Chuyên gia Nguyễn Thành Trực" },
  { src: "https://azmedia.com.vn/wp-content/uploads/2021/03/a-Quang-600x600.jpg", caption: "Chuyên gia Lê Đình Quang" },
  { src: "https://azmedia.com.vn/wp-content/uploads/2021/03/VC-1-1024x768.jpg", caption: "Hình ảnh lớp học Marketing Online" },
  { src: "https://azmedia.com.vn/wp-content/uploads/2021/03/khoa-hoc-1-1024x1024.jpg", caption: "Hoạt động đào tạo tại AZ Media" },
  { src: "https://azcoach.vn/wp-content/uploads/2019/08/lop-hoc-azcoach-1.jpg", caption: "Không gian lớp học thực chiến" },
  { src: "https://azcoach.vn/wp-content/uploads/2019/08/lop-hoc-azcoach-2.jpg", caption: "Học viên tham gia khóa học" },
  { src: "https://azcoach.vn/wp-content/uploads/2019/08/lop-hoc-azcoach-3.jpg", caption: "Giảng viên hướng dẫn tại lớp" },
];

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

const Section = ({ title, children, orange = false }) => (
  <Box className={`mt-2 p-4 shadow-sm ${orange ? "bg-orange-50" : "bg-white"}`}>
    <Text bold className={`mb-3 ${orange ? "text-orange-700" : "text-gray-900"}`}>
      {title}
    </Text>
    {children}
  </Box>
);

const MediaGallery = () => (
  <Section title="Hình ảnh trong khóa học">
    <Box className="grid grid-cols-2 gap-3">
      {galleryImages.map((image) => (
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
  </Section>
);

const TrainingMarketingOnline = () => {
  const callConsultant = () => {
    window.location.href = `tel:${contact.tel}`;
  };

  return (
    <Page className="bg-gray-100">
      <Header title="Nghề Marketing Online" showBackIcon className="custom-az-header z-50" />
      <style>{`
        .custom-az-header { background: linear-gradient(90deg, #f68b1f 0%, #ffb366 100%) !important; color: white !important; }
        .custom-az-header i { color: white !important; }
      `}</style>

      <Box className="pb-24">
        <Box className="bg-white">
          <img
            src={bannerImage}
            alt="Lớp huấn luyện dạy nghề Marketing Online"
            className="w-full h-auto object-contain"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        </Box>

        <Box className="bg-orange-500 px-4 py-5 text-white">
          <Text size="small" className="mb-2 font-semibold uppercase text-orange-100">
            Lớp huấn luyện dạy nghề Marketing Online
          </Text>
          <Text size="xLarge" bold className="mb-3 leading-tight text-white">
            “Trong 5 – 10 năm nữa, bạn chỉ có thể có hai lựa chọn”
          </Text>
          <Button className="mt-2 bg-white text-orange-600" prefixIcon={<Icon icon="zi-call" />} onClick={callConsultant}>
            Liên hệ để được tư vấn: {contact.phone}
          </Button>
        </Box>

        <Section title="Lớp dạy nghề Marketing Online – Điểm khởi đầu của ước mơ kinh doanh oline">
          {opening.map((line) => (
            <Text key={line} size="small" className="mb-3 leading-relaxed text-gray-700">
              {line}
            </Text>
          ))}
        </Section>

        <Section title="Với kinh doanh online, học đại học không phải là con đường duy nhất đi đến thành công">
          {universityText.map((line) => (
            <Text key={line} size="small" className="mb-3 leading-relaxed text-gray-700">
              {line}
            </Text>
          ))}
        </Section>

        <Section title="Nội dung chương trình học">
          <Text size="small" className="mb-4 leading-relaxed text-gray-600">
            Khóa học được chia làm 2 buổi vào thứ Bảy và Chủ Nhật. Học viên sẽ được thực hành ngay trên dự án dự án của mình với sự hướng dẫn của chuyên gia đầy kinh nghiệm.
          </Text>
          <BulletList items={lessons} />
        </Section>

        <Section title="Tặng ngay" orange>
          <Text size="large" bold className="mb-2 text-orange-700">
            Tranh thư pháp
          </Text>
          <Text size="large" bold className="mb-2 text-orange-700">
            và
          </Text>
          <Text size="large" bold className="text-orange-700">
            Chuyến du lịch trải nghiệm
          </Text>
        </Section>

        <Section title="Ai nên tham gia khóa học?">
          <BulletList items={audiences} />
        </Section>

        <Section title="Với tiêu chí “Lắng nghe để thấu hiểu, Hạnh phúc để thành công”">
          <Text size="small" className="mb-4 leading-relaxed text-gray-600">
            AZ Media cam kết mang đến những lợi ích lớn nhất dành cho học viên của mình:
          </Text>
          <Box className="flex flex-col gap-3">
            {azBenefits.map((item) => (
              <Box key={item.title} className="rounded-lg bg-gray-50 p-3">
                <Text bold className="mb-2 text-orange-600">
                  {item.title}
                </Text>
                <Text size="small" className="leading-relaxed text-gray-700">
                  {item.desc}
                </Text>
              </Box>
            ))}
          </Box>
        </Section>

        <Section title="AZ MEDIA có 2 chọn lựa cho bạn">
          <Box className="flex flex-col gap-3">
            <Box className="rounded-lg border border-orange-200 bg-orange-50 p-4">
              <Text bold className="text-orange-700">
                1/ Lớp dạy nghề Markekting Online không cam kết có việc làm giá 5 triệu đồng
              </Text>
            </Box>
            <Box className="rounded-lg border border-blue-200 bg-blue-50 p-4">
              <Text bold className="text-blue-700">
                2/ Lớp dạy nghề Markekting Online có cam kết có việc làm giá 20 triệu đồng
              </Text>
            </Box>
          </Box>
          <Text size="small" className="mt-4 leading-relaxed text-gray-700">
            Liên hệ đăng ký: {contact.phone}
          </Text>
          <Text size="small" bold className="mt-1 text-orange-600">
            Đăng ký càng sớm, giá càng ưu đãi!
          </Text>
        </Section>

        <Section title="Lịch học tại AZ MEDIA">
          <Text size="small" className="leading-relaxed text-gray-700">
            Hiện tại đang cập nhật.
          </Text>
        </Section>

        <Section title="Địa điểm lớp học">
          <Text size="small" className="leading-relaxed text-gray-700">
            {contact.location}
          </Text>
        </Section>

        <Section title="Cam kết khi bạn học tại AZ MEDIA">
          <Box className="flex flex-col gap-3">
            {commitments.map((item) => (
              <Box key={item.title} className="rounded-lg bg-gray-50 p-3">
                <Text bold className="mb-2 text-gray-900">
                  {item.title}
                </Text>
                <Text size="small" className="leading-relaxed text-gray-700">
                  {item.desc}
                </Text>
              </Box>
            ))}
          </Box>
        </Section>

        <Section title="Các chuyên gia của AZ MEDIA">
          <Box className="flex flex-col gap-3">
            {experts.map((expert) => (
              <Box key={expert.name} className="flex gap-3 rounded-lg bg-gray-50 p-3">
                <img src={expert.image} alt={expert.name} className="h-16 w-16 flex-shrink-0 rounded-full object-cover" />
                <Box className="min-w-0 flex-1">
                  <Text bold className="text-gray-900">
                    {expert.name}
                  </Text>
                  <Text size="xSmall" bold className="mt-1 text-orange-500">
                    {expert.role}
                  </Text>
                  <Text size="xSmall" className="mt-1 leading-relaxed text-gray-500">
                    {expert.desc}
                  </Text>
                </Box>
              </Box>
            ))}
          </Box>
        </Section>

        <MediaGallery />

        <Section title="Bạn còn chần chừ gì nữa? Hãy đăng ký ngay" orange>
          <Button className="w-full bg-orange-600 py-3 font-bold text-white" prefixIcon={<Icon icon="zi-call" />} onClick={callConsultant}>
            Gọi ngay
          </Button>
        </Section>
      </Box>

      <Box className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-white p-3">
        <Button className="w-full bg-orange-600 py-3 font-bold text-white" prefixIcon={<Icon icon="zi-call" />} onClick={callConsultant}>
          Gọi tư vấn ngay
        </Button>
      </Box>
    </Page>
  );
};

export default TrainingMarketingOnline;
