package com.app.ocrqr.controller;

import com.app.ocrqr.dto.ApiResponse;
import com.app.ocrqr.dto.DirectionRequestDTO;

import com.app.ocrqr.dto.SingleQrResponseDTO;
import com.app.ocrqr.dto.TextQrRequestDTO;
import com.app.ocrqr.entity.ScanResult;
import com.app.ocrqr.exception.QrGenerationException;
import com.app.ocrqr.repository.ScanResultRepository;
import com.app.ocrqr.service.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
@Slf4j
@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class OcrQrController {

    private final OcrService ocr;
    private final QrService qr;
    private final PdfService pdf;
    private final SeriesService series;
    private final DirectionSeriesService directionService;
    private final ScanResultRepository scanResultRepository;

    private void saveScanResult(String extractedText, String qrBase64) {
        ScanResult scanResult = new ScanResult();
        scanResult.setExtractedText(extractedText);
        scanResult.setQrBase64(qrBase64);
        scanResultRepository.save(scanResult);
    }

    @PostMapping("/single")
    public ResponseEntity<ApiResponse<SingleQrResponseDTO>> single(@RequestParam MultipartFile file) throws Exception {
        try {
        String text = ocr.extractText(file);
        String qrBase64 = "data:image/png;base64," + qr.generate(text);

        saveScanResult(text, qrBase64);

        SingleQrResponseDTO response =
                new SingleQrResponseDTO(text,qrBase64);

        return ResponseEntity.ok(
                new ApiResponse<SingleQrResponseDTO>("QR Generated Successfully", true, response)
        );
        } catch (Exception e) {
            throw new QrGenerationException("Failed to generate QR", e);
        }
    }

    @PostMapping(value="/multi", consumes = MediaType.MULTIPART_FORM_DATA_VALUE, produces = MediaType.APPLICATION_PDF_VALUE)
    public ResponseEntity<byte[]> multi(@RequestParam("files") List<MultipartFile> files) throws Exception {

        List<String> list = new ArrayList<>();

        for(MultipartFile f: files) {
            String text = ocr.extractText(f);
            String qrBase64 = qr.generate(text);
            list.add(qrBase64);
            saveScanResult(text, qrBase64);
        }

        byte[] pdfBytes = pdf.generate(list);

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,"attachment; filename=multi.pdf")
                .body(pdfBytes);
    }


    @PostMapping(value="/direction", produces = MediaType.APPLICATION_PDF_VALUE)
    public ResponseEntity<byte[]> direction(@RequestBody DirectionRequestDTO req) throws Exception {

        List<String> texts =
                directionService.generateDirectional(req.getSeed(), req.getSteps(), req.getDirection());

        List<String> qrs = new ArrayList<>();

        for(String t : texts){
            String qrBase64 = qr.generate(t);
            qrs.add(qrBase64);
            saveScanResult(t, qrBase64);
        }

        byte[] pdfBytes = pdf.generate(qrs);

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,"attachment; filename=direction.pdf")
                .body(pdfBytes);
    }
    @PostMapping("/text")
    public ResponseEntity<ApiResponse<SingleQrResponseDTO>> generateFromText(
            @RequestBody TextQrRequestDTO req) throws Exception {

        // ✅ Validation
        if (req.getText() == null || req.getText().isBlank()) {
            log.error("Text is empty");
            throw new IllegalArgumentException("Text cannot be empty");
        }

        String qrBase64 = "data:image/png;base64," + qr.generate(req.getText());

        saveScanResult(req.getText(), qrBase64);

        SingleQrResponseDTO response =
                new SingleQrResponseDTO(req.getText(), qrBase64);

        return ResponseEntity.ok(
                new ApiResponse<>("QR Generated Successfully", true, response)
        );
    }

    @GetMapping("/data")
    public ResponseEntity<ApiResponse<List<ScanResult>>> getAllResults() {
        List<ScanResult> results = scanResultRepository.findAll();

        return ResponseEntity.ok(
                new ApiResponse<>("Fetched stored scan results", true, results)
        );
    }
}
