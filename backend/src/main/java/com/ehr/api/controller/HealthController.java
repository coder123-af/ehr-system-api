package com.ehr.api.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/health")
@CrossOrigin("*")
public class HealthController {

    @GetMapping("/bmi")
    public Map<String, String> getBMI() {
        Map<String, String> data = new HashMap<>();
        data.put("bmi", "22.5");
        return data;
    }

    @GetMapping("/trends")
    public List<Integer> getTrends() {
        return Arrays.asList(20, 22, 21, 23, 22);
    }
}