import React, { useState } from "react";
import { Page, BottomNavigation, Icon, Box, Text, Header } from "zmp-ui";
import BannerSlider from "../components/BannerSlider"; 
import AboutSection from "../components/AboutSection";
import ProcessSection from "../components/ProcessSection"; // 
import SalesChannelsSection from "../components/SalesChannelsSection";
import ServicesSection from "../components/ServicesSection";
import TrainingSection from "../components/TrainingSection";
import CompanyProfilesSection from "../components/CompanyProfilesSection"; // <-- Import dòng này
import ServicesTab from "../components/ServicesTab";

const AppLayout = () => {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <Page className="bg-gray-100 flex flex-col h-screen relative">
      
      {/* HEADER CỐ ĐỊNH (Không có menu, chỉ hiển thị Logo) */}
      <Header
        className="custom-az-header z-50"
        showBackIcon={false}
        title={
          <Box flex flexDirection="row" alignItems="center">
            <img 
              src="https://azmedia.com.vn/wp-content/uploads/2021/04/logo-azmedia.png" 
              alt="AZ Media" 
              style={{ height: "32px", backgroundColor: "white", padding: "4px", borderRadius: "4px", objectFit: "contain" }}
            />
          </Box>
        }
      />
      <style>{`
        .custom-az-header { background: linear-gradient(90deg, #f68b1f 0%, #ffb366 100%) !important; }
      `}</style>

      {/* KHU VỰC NỘI DUNG CHÍNH */}
      <Box className="flex-1 overflow-y-auto pb-16">
        
        {/* TAB TRANG CHỦ */}
        {activeTab === "home" && (
          <Box className="flex flex-col">
            {/* 1. Gọi Banner Slider ra đây */}
            <BannerSlider />
            {/* 2. Tìm hiểu về chúng tôi */}
            <AboutSection />
            {/* 3. Quy trình thực hiện */}
            <ProcessSection />
            {/* 4. Các kênh bán hàng Online */}
            <SalesChannelsSection />
            {/* 5. Dịch vụ cung ứng */}
            <ServicesSection />
            {/* 6. Đào tạo Marketing Online */}
            <TrainingSection />
            {/* 7. Hồ sơ khách hàng tiêu biểu */}
            <CompanyProfilesSection />
          </Box>
        )}

        {/* CÁC TAB KHÁC... */}
        {activeTab === "training" && (<Box className="p-4"><Text bold>Trang Đào Tạo</Text></Box>)}
        
        {/* TAB DỊCH VỤ VỪA TẠO */}
        {activeTab === "services" && (
          <ServicesTab />
        )}

        {activeTab === "news" && (<Box className="p-4"><Text bold>Trang Tin Tức</Text></Box>)}
      </Box>

      {/* BOTTOM NAVIGATION */}
      <BottomNavigation fixed activeKey={activeTab} onChange={(key) => setActiveTab(key)} className="z-50">
        <BottomNavigation.Item key="home" label="Trang chủ" icon={<Icon icon="zi-home" />} activeIcon={<Icon icon="zi-home" className="text-orange-500" />} />
        <BottomNavigation.Item key="training" label="Đào tạo" icon={<Icon icon="zi-group" />} activeIcon={<Icon icon="zi-group" className="text-orange-500" />} />
        <BottomNavigation.Item key="services" label="Dịch vụ" icon={<Icon icon="zi-star" />} activeIcon={<Icon icon="zi-star" className="text-orange-500" />} />
        <BottomNavigation.Item key="news" label="Tin tức" icon={<Icon icon="zi-notif" />} activeIcon={<Icon icon="zi-notif" className="text-orange-500" />} />
      </BottomNavigation>
      
    </Page>
  );
};

export default AppLayout;