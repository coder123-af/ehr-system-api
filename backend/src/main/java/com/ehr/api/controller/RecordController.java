package com.ehr.api.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/records")
@CrossOrigin("*")
public class RecordController {

    @GetMapping
    public List<Map<String, String>> getRecords() {

        List<Map<String, String>> list = new ArrayList<>();

        Map<String, String> r1 = new HashMap<>();
        r1.put("date", "2026-04-01");
        r1.put("details", "Blood Test Normal");

        list.add(r1);

        return list;
    }
}