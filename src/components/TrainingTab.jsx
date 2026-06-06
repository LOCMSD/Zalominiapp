import React from "react";
import { Box, Text, Icon, Button, useNavigate } from "zmp-ui";

const advancedCourses = [
  {
    id: 1,
    title: "Lớp huấn luyện dạy nghề Marketing Online",
    desc: "Phân tích sản phẩm, viết nội dung website, SEO, Facebook Marketing, Google Ads, Youtube và thương mại điện tử.",
    icon: "zi-star",
    color: "text-orange-500",
    bg: "bg-orange-50",
    path: "/dao-tao/day-nghe-marketing-online",
  },
  {
    id: 2,
    title: "Khóa học quản trị nội dung Website",
    desc: "Biết cách xây dựng, chăm sóc và tối ưu nội dung website để phục vụ bán hàng online bền vững.",
    icon: "zi-edit-text",
    color: "text-blue-500",
    bg: "bg-blue-50",
    path: "/dao-tao/quan-tri-noi-dung-website",
  },
  {
    id: 3,
    title: "Khóa học SEO Thực chiến",
    desc: "Nắm nền tảng SEO, triển khai từ khóa và tối ưu website để tăng khả năng xuất hiện trên Google.",
    icon: "zi-search",
    color: "text-green-600",
    bg: "bg-green-50",
    path: "/dao-tao/seo-thuc-chien",
  },
  {
    id: 4,
    title: "Video Marketing Kênh Youtube",
    desc: "Lên ý tưởng, xây dựng thương hiệu bằng video và khai thác Youtube như một kênh truyền thông dài hạn.",
    icon: "zi-video",
    color: "text-red-500",
    bg: "bg-red-50",
    path: "/dao-tao/video-marketing-youtube",
  },
  {
    id: 5,
    title: "Khóa học Google Ads nâng cao",
    desc: "Quản lý ngân sách, tối ưu chiến dịch quảng cáo và đo lường hiệu quả theo mục tiêu kinh doanh.",
    icon: "zi-poll",
    color: "text-yellow-600",
    bg: "bg-yellow-50",
    path: "/dao-tao/google-ads-nang-cao",
  },
  {
    id: 6,
    title: "Khóa Facebook nâng cao",
    desc: "Tối ưu chiến dịch Facebook, kiểm soát chi phí quảng cáo và phát triển hệ thống bán hàng qua fanpage.",
    icon: "zi-chat",
    color: "text-indigo-500",
    bg: "bg-indigo-50",
    path: "/dao-tao/facebook-nang-cao",
  },
];

const benefits = [
  "Lên kế hoạch chiến dịch Marketing chuẩn xác",
  "Quản lý ngân sách dự án hiệu quả",
  "Nâng cao chuyên môn nhân sự Marketing",
  "Ứng dụng để khởi nghiệp hoặc phát triển nghề Marketing",
];

const classModules = [
  "Xây dựng Doanh nghiệp Online",
  "Nghề Marketing Online",
  "Chụp ảnh quảng cáo",
  "Thiết kế Video quảng cáo",
];

const contact = {
  phone: "0968825068",
  email: "azmedia.com.vn@gmail.com",
};

const TrainingTab = () => {
  const navigate = useNavigate();

  const callConsultant = () => {
    window.location.href = `tel:${contact.phone}`;
  };

  const sendEmail = () => {
    window.location.href = `mailto:${contact.email}`;
  };

  return (
    <Box className="min-h-full bg-gray-100 pb-8">
      <Box className="relative overflow-hidden bg-orange-500 px-4 pb-6 pt-5 text-white">
        <Box className="absolute right-[-32px] top-[-28px] h-28 w-28 rounded-full bg-white opacity-15" />
        <Box className="absolute bottom-[-44px] left-[-36px] h-32 w-32 rounded-full bg-white opacity-10" />

        <Text size="small" className="relative mb-2 font-semibold uppercase text-orange-100">
          Đào tạo Marketing
        </Text>
        <Text size="xLarge" bold className="relative mb-3 leading-tight text-white">
          Lớp nâng cao
        </Text>
        <Text size="small" className="relative leading-relaxed text-orange-50">
          Chương trình dành cho người muốn hiểu sâu Digital Marketing, biết lập kế hoạch, quản lý ngân sách và vận hành nhiều kênh bán hàng online.
        </Text>
      </Box>

      <Box className="px-4">
        <Box className="-mt-5 rounded-lg bg-white p-4 shadow-sm">
          <Text bold className="mb-2 text-gray-900">
            Mục tiêu khóa học
          </Text>
          <Text size="small" className="leading-relaxed text-gray-600">
            Không chỉ học công cụ Facebook hay Google, học viên được định hướng tư duy chiến lược, phối hợp nhiều kênh truyền thông và thực hành trên bài toán kinh doanh thật.
          </Text>

          <Box className="mt-4 grid grid-cols-3 gap-2">
            <Box className="rounded-lg bg-orange-50 p-3 text-center">
              <Icon icon="zi-poll" className="mb-1 text-xl text-orange-500" />
              <Text size="xxSmall" bold className="text-gray-700">
                Chuyên môn sâu
              </Text>
            </Box>
            <Box className="rounded-lg bg-blue-50 p-3 text-center">
              <Icon icon="zi-trend-up" className="mb-1 text-xl text-blue-500" />
              <Text size="xxSmall" bold className="text-gray-700">
                Chiến lược
              </Text>
            </Box>
            <Box className="rounded-lg bg-green-50 p-3 text-center">
              <Icon icon="zi-group" className="mb-1 text-xl text-green-600" />
              <Text size="xxSmall" bold className="text-gray-700">
                Vận hành đội ngũ
              </Text>
            </Box>
          </Box>
        </Box>

        <Box className="mt-3 rounded-lg bg-white p-4 shadow-sm">
          <Text bold className="mb-3 text-gray-900">
            Giá trị học viên nhận được
          </Text>
          <Box className="flex flex-col gap-3">
            {benefits.map((benefit) => (
              <Box key={benefit} className="flex items-start gap-3">
                <Box className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-orange-100">
                  <Icon icon="zi-check" className="text-sm text-orange-600" />
                </Box>
                <Text size="small" className="leading-snug text-gray-700">
                  {benefit}
                </Text>
              </Box>
            ))}
          </Box>
        </Box>

        <Box className="mt-3 rounded-lg bg-white p-4 shadow-sm">
          <Box className="mb-3 flex items-center justify-between gap-3">
            <Box>
              <Text bold className="text-gray-900">
                Các lớp nâng cao
              </Text>
              <Text size="xSmall" className="mt-1 text-gray-500">
                Theo nhóm khóa học trên website AZ Media
              </Text>
            </Box>
            <Icon icon="zi-chevron-down" className="text-orange-500" />
          </Box>

          <Box className="flex flex-col gap-3">
            {advancedCourses.map((course) => (
              <Box
                key={course.id}
                className="flex gap-3 rounded-lg border border-gray-100 bg-white p-3 shadow-sm active:bg-orange-50"
                onClick={() => {
                  if (course.path) {
                    navigate(course.path);
                  }
                }}
              >
                <Box className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg ${course.bg}`}>
                  <Icon icon={course.icon} className={`text-xl ${course.color}`} />
                </Box>
                <Box className="min-w-0 flex-1">
                  <Text bold className="leading-snug text-gray-900 whitespace-normal break-words">
                    {course.title}
                  </Text>
                  <Text size="xSmall" className="mt-1 leading-relaxed text-gray-500 whitespace-normal break-words">
                    {course.desc}
                  </Text>
                  <Text size="xSmall" className={`mt-2 font-semibold ${course.path ? "text-orange-500" : "text-gray-400"}`}>
                    {course.path ? "Xem chi tiết khóa học" : "Đang cập nhật nội dung"}
                  </Text>
                </Box>
                {course.path && (
                  <Icon icon="zi-chevron-right" className="mt-1 flex-shrink-0 text-orange-400" />
                )}
              </Box>
            ))}
          </Box>
        </Box>

        <Box className="mt-3 rounded-lg bg-white p-4 shadow-sm">
          <Text bold className="mb-3 text-gray-900">
            Cấu trúc chương trình chuyên sâu
          </Text>
          <Box className="relative border-l-2 border-orange-200 pl-4">
            {classModules.map((module, index) => (
              <Box key={module} className="relative mb-4 last:mb-0">
                <Box className="absolute -left-[25px] top-0 flex h-8 w-8 items-center justify-center rounded-full border-4 border-white bg-orange-500">
                  <Text size="xSmall" bold className="text-white">
                    {index + 1}
                  </Text>
                </Box>
                <Box className="rounded-lg bg-gray-50 p-3">
                  <Text size="small" bold className="text-gray-800">
                    {module}
                  </Text>
                </Box>
              </Box>
            ))}
          </Box>
        </Box>

        <Box className="mt-3 rounded-lg bg-orange-50 p-4 shadow-sm">
          <Text bold className="mb-2 text-orange-700">
            Đăng ký tư vấn lớp nâng cao
          </Text>
          <Text size="small" className="mb-4 leading-relaxed text-gray-700">
            AZ Media hỗ trợ tư vấn chương trình phù hợp theo mục tiêu học nghề, khởi nghiệp hoặc nâng cấp đội ngũ Marketing doanh nghiệp.
          </Text>
          <Box className="flex gap-3">
            <Button
              className="flex-1 bg-orange-500 text-white"
              prefixIcon={<Icon icon="zi-call" />}
              onClick={callConsultant}
            >
              Gọi tư vấn
            </Button>
            <Button
              className="flex-1 border border-orange-500 bg-white text-orange-600"
              prefixIcon={<Icon icon="zi-email" />}
              onClick={sendEmail}
            >
              Gửi email
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default TrainingTab;
