package com.ehr.api.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/reports")
@CrossOrigin("*")
public class ReportController {

    @PostMapping
    public Map<String, String> uploadReport() {

        Map<String, String> res = new HashMap<>();
        res.put("message", "Report uploaded successfully");

        return res;
    }
}