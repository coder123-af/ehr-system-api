package com.ehr.api.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/logs")
@CrossOrigin("*")
public class LogController {

    @GetMapping
    public List<String> logs() {
        return Arrays.asList("Login success", "Viewed dashboard");
    }
}