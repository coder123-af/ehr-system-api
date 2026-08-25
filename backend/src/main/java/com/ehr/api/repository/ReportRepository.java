package com.ehr.api.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ehr.api.model.Report;

public interface ReportRepository extends JpaRepository<Report, Long> {
}