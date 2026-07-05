package com.app.ocrqr.service;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class SeriesService {

    public List<String> generate(String input, int count) {

        Pattern p = Pattern.compile("(.*?)(\\d+)([^\\d]*)$");
        Matcher m = p.matcher(input);

        if(!m.matches())
            throw new RuntimeException("No numeric part found");

        String prefix = m.group(1);
        String num = m.group(2);
        String suffix = m.group(3);

        int len = num.length();
        long start = Long.parseLong(num);

        List<String> list = new ArrayList<>();

        for(int i=0;i<count;i++) {
            list.add(prefix + String.format("%0"+len+"d", start+i) + suffix);
        }

        return list;
    }
}
