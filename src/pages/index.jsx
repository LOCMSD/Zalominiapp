import React, { useState } from "react";
import { Page, BottomNavigation, Icon, Box, Text, Header } from "zmp-ui";

// CHỈ CẦN IMPORT ĐÚNG 3 COMPONENT NÀY LÀ ĐỦ
import HomeTab from "../components/HomeTab"; 
import ServicesTab from "../components/ServicesTab";
import TrainingTab from "../components/TrainingTab"; 

const AppLayout = () => {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <Page className="bg-gray-100 flex flex-col h-screen relative">
      
      {/* HEADER CỐ ĐỊNH - SẠCH SẼ */}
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
        .custom-az-header { background: linear-gradient(90deg, #f68b1f 0%, #ffb366 100%) !important; color: white !important; }
        .custom-az-header i { color: white !important; }
      `}</style>

      {/* KHU VỰC NỘI DUNG CHÍNH (Đã được tinh gọn tối đa) */}
      <Box className="flex-1 overflow-y-auto pb-16">
        
        {/* TAB TRANG CHỦ (Đã được đóng gói vào HomeTab) */}
        {activeTab === "home" && <HomeTab />}

        {/* TAB ĐÀO TẠO */}
        {activeTab === "training" && <TrainingTab />}
        
        {/* TAB DỊCH VỤ */}
        {activeTab === "services" && <ServicesTab />}

        {/* TAB TIN TỨC */}
        {activeTab === "news" && (<Box className="p-4"><Text bold>Trang Tin Tức</Text></Box>)}
      </Box>

      {/* BOTTOM NAVIGATION CHUẨN 4 TAB */}
      <BottomNavigation fixed activeKey={activeTab} onChange={(key) => setActiveTab(key)} className="z-50 border-t border-gray-200">
        <BottomNavigation.Item key="home" label="Trang chủ" icon={<Icon icon="zi-home" />} activeIcon={<Icon icon="zi-home" className="text-orange-500" />} />
        <BottomNavigation.Item key="training" label="Đào tạo" icon={<Icon icon="zi-group" />} activeIcon={<Icon icon="zi-group" className="text-orange-500" />} />
        <BottomNavigation.Item key="services" label="Dịch vụ" icon={<Icon icon="zi-star" />} activeIcon={<Icon icon="zi-star" className="text-orange-500" />} />
        <BottomNavigation.Item key="news" label="Tin tức" icon={<Icon icon="zi-notif" />} activeIcon={<Icon icon="zi-notif" className="text-orange-500" />} />
      </BottomNavigation>
      
    </Page>
  );
};

export default AppLayout;