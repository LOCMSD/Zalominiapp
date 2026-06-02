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

            {/* Tuyến đường trang chi tiết độc lập (Không dính Bottom Navigation) */}
            
          </AnimationRoutes>
        </ZMPRouter>
      </SnackbarProvider>
    </App>
  );
};

export default Layout;