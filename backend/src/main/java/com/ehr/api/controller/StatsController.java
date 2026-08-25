package com.ehr.api.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/home")
@CrossOrigin("*")
public class StatsController {

    @GetMapping("/stats")
    public Map<String, Integer> getStats() {
        Map<String, Integer> stats = new HashMap<>();
        stats.put("visits", 5);
        stats.put("reports", 3);
        stats.put("patients", 10);
        stats.put("todayVisits", 2);
        stats.put("totalVisits", 50);
        stats.put("pending", 1);
        stats.put("users", 8);
        return stats;
    }
}