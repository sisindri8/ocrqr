package com.app.ocrqr.dto;

import jakarta.validation.constraints.NotBlank;

public class TextQrRequestDTO {

    @NotBlank(message = "Text cannot be empty")
    private String text;

    public TextQrRequestDTO() {}

    public TextQrRequestDTO(String text) {
        this.text = text;
    }

    public String getText() { return text; }

    public void setText(String text) { this.text = text; }
}
