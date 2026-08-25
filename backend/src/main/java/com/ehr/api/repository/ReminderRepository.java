package com.ehr.api.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import com.ehr.api.model.Reminder;

public interface ReminderRepository extends JpaRepository<Reminder, Long> {

    // 🔥 IMPORTANT
    List<Reminder> findByPatientUsername(String patientUsername);
}