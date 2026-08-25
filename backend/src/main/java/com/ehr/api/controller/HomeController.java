package com.ehr.api.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/home")
@CrossOrigin("*")
public class HomeController {

    @GetMapping("/stats")
    public Map<String, Integer> stats() {
        Map<String, Integer> m = new HashMap<>();

        m.put("visits", 5);
        m.put("reports", 2);
        m.put("patients", 10);
        m.put("todayVisits", 3);
        m.put("totalVisits", 20);
        m.put("pending", 1);
        m.put("users", 4);

        return m;
    }
}