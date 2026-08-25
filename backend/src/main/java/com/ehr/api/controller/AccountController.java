package com.ehr.api.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/accounts")
@CrossOrigin("*")
public class AccountController {

    @PutMapping("/password")
    public Map<String, String> changePassword(@RequestBody Map<String, String> req) {

        Map<String, String> res = new HashMap<>();
        res.put("message", "Password updated successfully");

        return res;
    }
}