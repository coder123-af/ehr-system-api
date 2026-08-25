package com.ehr.api.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ehr.api.model.Patient;

public interface PatientRepository extends JpaRepository<Patient, Long> {}