package com.app.ocrqr.dto;



public class SingleQrResponseDTO {

    private String text;
    private String qrBase64;


    public SingleQrResponseDTO() {}

    public SingleQrResponseDTO(String text, String qrBase64) {
        this.text = text;
        this.qrBase64 = qrBase64;
    }

    public String getText() {
        return text;
    }

    public void setText(String text) {
        this.text = text;
    }

    public String getQrBase64() {
        return qrBase64;
    }

    public void setQrBase64(String qrBase64) {
        this.qrBase64 = qrBase64;
    }
}
