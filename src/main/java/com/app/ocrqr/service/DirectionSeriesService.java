package com.app.ocrqr.service;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class DirectionSeriesService {

    public List<String> generateDirectional(String seed, int steps, String direction) {

        List<String> result = new ArrayList<>();

        String[] parts = seed.split("-");

        String p1 = parts[0];
        String p2 = parts[1];
        String p3 = parts[2];
        int number = Integer.parseInt(parts[3]);
        char letter = parts[4].charAt(0);

        direction = direction.toUpperCase();

        for(int i=1; i<=steps; i++) {

            switch(direction) {

                case "RIGHT":
                    result.add(p1+"-"+p2+"-"+p3+"-"+String.format("%02d", number)+"-"+(char)(letter+i));
                    break;

                case "LEFT":
                    if(letter - i >= 'A')
                        result.add(p1+"-"+p2+"-"+p3+"-"+String.format("%02d", number)+"-"+(char)(letter-i));
                    break;

                case "UP":
                    result.add(p1+"-"+p2+"-"+p3+"-"+String.format("%02d", number+i)+"-"+letter);
                    break;

                case "DOWN":
                    result.add(p1+"-"+p2+"-"+p3+"-"+String.format("%02d", number-i)+"-"+letter);
                    break;

                default:
                    throw new RuntimeException("Invalid Direction: Use LEFT / RIGHT / UP / DOWN");
            }
        }

        return result;
    }
}
