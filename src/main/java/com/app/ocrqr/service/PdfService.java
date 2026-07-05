package com.app.ocrqr.service;

import com.lowagie.text.Document;
import com.lowagie.text.Image;
import com.lowagie.text.Paragraph;
import com.lowagie.text.pdf.PdfWriter;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.util.Base64;
import java.util.List;

@Service
public class PdfService {

    public byte[] generate(List<String> base64s) throws Exception {

        Document doc = new Document();
        ByteArrayOutputStream out = new ByteArrayOutputStream();

        PdfWriter.getInstance(doc, out);
        doc.open();

        for(String b : base64s) {
            byte[] imgBytes = Base64.getDecoder().decode(b);
            Image img = Image.getInstance(imgBytes);
            doc.add(img);
            doc.add(new Paragraph("\n"));
        }

        doc.close();
        return out.toByteArray();
    }
}