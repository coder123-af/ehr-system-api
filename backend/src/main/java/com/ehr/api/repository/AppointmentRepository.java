package com.ehr.api.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import com.ehr.api.model.Appointment;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    List<Appointment> findByDoctorUsername(String doctorUsername);
}