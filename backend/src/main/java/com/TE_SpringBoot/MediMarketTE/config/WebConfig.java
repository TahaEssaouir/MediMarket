//package com.TE_SpringBoot.MediMarketTE.config;
//
//import org.springframework.beans.factory.annotation.Value;
//import org.springframework.context.annotation.Configuration;
//import org.springframework.web.servlet.config.annotation.*;
//
//@Configuration
//public class WebConfig implements WebMvcConfigurer {
//
//    @Value("${file.storage.vendor}")
//    private String vendorRoot; // uploads/vendor
//
//    @Override
//    public void addResourceHandlers(ResourceHandlerRegistry registry) {
//        // http://localhost:9097/static/vendor/<filename> -> file:./uploads/vendor/<filename>
//        registry.addResourceHandler("/static/vendor/**")
//                .addResourceLocations("file:./" + (vendorRoot.endsWith("/") ? vendorRoot : vendorRoot + "/"))
//                .setCachePeriod(3600);
//    }
//}
