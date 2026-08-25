package com.ehr.api.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;
import com.ehr.api.repository.ReminderRepository;
import com.ehr.api.model.Reminder;

@RestController
@RequestMapping("/api/reminders")
@CrossOrigin("*")
public class ReminderController {

    private final ReminderRepository repo;

    public ReminderController(ReminderRepository repo) {
        this.repo = repo;
    }

    // ✅ Get reminders for a user
    @GetMapping
    public List<Reminder> getByUser(@RequestParam String username) {
        return repo.findByPatientUsername(username);
    }

    // ✅ Add reminder
    @PostMapping
    public Reminder add(@RequestBody Reminder r) {
        return repo.save(r);
    }

    // ✅ Delete reminder
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        repo.deleteById(id);
    }
}