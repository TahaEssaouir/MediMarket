package com.TE_SpringBoot.MediMarketTE.dto.chatbot;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.util.Map;

@Data
public class ChatRequest {
    @NotBlank
    private String message;
    private Map<String, Object> context; // locale, page, etc.
}