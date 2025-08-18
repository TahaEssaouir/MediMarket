package com.TE_SpringBoot.MediMarketTE.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.nio.file.Path;
import java.nio.file.Paths;

@Configuration
public class StaticResourceConfig implements WebMvcConfigurer {

    @Value("${file.storage.vendor}")
    private String vendorRoot; // ex: uploads/vendor

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        // Répertoire ABSOLU vers uploads/vendor
        Path root = Paths.get(vendorRoot).toAbsolutePath().normalize(); // …/uploads/vendor
        String location = "file:" + root.toString() + "/";

        registry.addResourceHandler("/static/vendor/**")
                .addResourceLocations(location)   // ==> file:/.../uploads/vendor/
                .setCachePeriod(3600);
    }
}