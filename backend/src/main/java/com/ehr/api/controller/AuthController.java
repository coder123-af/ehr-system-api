package com.ehr.api.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;

import com.ehr.api.model.User;
import com.ehr.api.repository.UserRepository;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("*")
public class AuthController {

    private final UserRepository repo;

    public AuthController(UserRepository repo) {
        this.repo = repo;
    }

    @PostMapping("/register")
    public Map<String, Object> register(@RequestBody User req) {
        Map<String, Object> res = new HashMap<>();

        if (repo.findByUsername(req.getUsername()) != null) {
            res.put("success", false);
            res.put("message", "Username already exists");
            return res;
        }

        repo.save(req);

        res.put("success", true);
        res.put("message", "Registered");
        return res;
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody User req) {
        Map<String, Object> res = new HashMap<>();

        User user = repo.findByUsername(req.getUsername());

        if (user == null) {
            res.put("success", false);
            res.put("message", "User not found");
            return res;
        }

        if (!user.getPassword().equals(req.getPassword())) {
            res.put("success", false);
            res.put("message", "Wrong password");
            return res;
        }

        res.put("success", true);
        res.put("role", user.getRole());
        res.put("name", user.getName());
        res.put("username", user.getUsername());

        return res;
    }
}