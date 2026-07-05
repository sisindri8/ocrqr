package com.app.ocrqr.service;

import org.springframework.beans.factory.annotation.Value;
import net.sourceforge.tess4j.ITesseract;
import net.sourceforge.tess4j.Tesseract;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.nio.file.Files;

@Service
public class OcrService {

    @Value("${tesseract.datapath}")
    private String dataPath;

    public String extractText(MultipartFile file) throws Exception {

        File temp = Files.createTempFile("ocr_", file.getOriginalFilename()).toFile();
        file.transferTo(temp);

        ITesseract t = new Tesseract();
        t.setDatapath(dataPath);

        String result = t.doOCR(temp);
        temp.delete();

        return result.trim();
    }
}