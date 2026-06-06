import React from "react";

import { getSystemInfo } from "zmp-sdk";
import {
  AnimationRoutes,
  App,
  Route,
  ZMPRouter,
  SnackbarProvider,
} from "zmp-ui";

import HomePage from "../pages/index";
import ServiceWebDesign from "../pages/ServiceWebDesign";
import ServiceFacebook from "../pages/ServiceFacebook";
import ServiceContent from "../pages/ServiceContent";
import TrainingMarketingOnline from "../pages/TrainingMarketingOnline";
import AdvancedCourseDetail from "../pages/AdvancedCourseDetail";
const Layout = () => {
  return (
    <App theme={getSystemInfo().zaloTheme}>
      <SnackbarProvider>
        <ZMPRouter>
          <AnimationRoutes>
            {/* Tuyến đường trang chủ (Chứa Bottom Navigation) */}
            <Route path="/" element={<HomePage />}></Route>
            <Route path="/service-web-design" element={<ServiceWebDesign />}></Route>
            <Route path="/service-facebook" element={<ServiceFacebook />}></Route>
            <Route path="/service-content" element={<ServiceContent />}></Route>
            <Route path="/dao-tao/day-nghe-marketing-online" element={<TrainingMarketingOnline />}></Route>
            <Route path="/dao-tao/quan-tri-noi-dung-website" element={<AdvancedCourseDetail courseKey="websiteAdmin" />}></Route>
            <Route path="/dao-tao/seo-thuc-chien" element={<AdvancedCourseDetail courseKey="seo" />}></Route>
            <Route path="/dao-tao/video-marketing-youtube" element={<AdvancedCourseDetail courseKey="youtube" />}></Route>
            <Route path="/dao-tao/google-ads-nang-cao" element={<AdvancedCourseDetail courseKey="googleAds" />}></Route>
            <Route path="/dao-tao/facebook-nang-cao" element={<AdvancedCourseDetail courseKey="facebook" />}></Route>

            {/* Tuyến đường trang chi tiết độc lập (Không dính Bottom Navigation) */}
            
          </AnimationRoutes>
        </ZMPRouter>
      </SnackbarProvider>
    </App>
  );
};

export default Layout;
