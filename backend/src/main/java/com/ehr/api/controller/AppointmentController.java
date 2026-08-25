package com.ehr.api.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;
import com.ehr.api.repository.AppointmentRepository;
import com.ehr.api.model.Appointment;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin("*")
public class AppointmentController {

    private final AppointmentRepository repo;

    public AppointmentController(AppointmentRepository repo) {
        this.repo = repo;
    }

    // ✅ Get doctor-specific appointments
    @GetMapping
    public List<Appointment> get(@RequestParam String username) {
        return repo.findByDoctorUsername(username);
    }

    // ✅ Add
    @PostMapping
    public Appointment add(@RequestBody Appointment a) {
        return repo.save(a);
    }

    // ✅ Delete
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        repo.deleteById(id);
    }
}