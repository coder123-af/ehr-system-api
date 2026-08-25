package com.ehr.api.model;

import jakarta.persistence.*;

@Entity
@Table(name="reminders")
public class Reminder {
    @Id
    @GeneratedValue(strategy=GenerationType.AUTO)
    private Long id;
    private String medicine;
    private String time;
    private String note;
    private String patientUsername;

    public Long getId() { return id; }
    public String getMedicine() { return medicine; }
    public void setMedicine(String medicine) { this.medicine = medicine; }
    public String getTime() { return time; }
    public void setTime(String time) { this.time = time; }
    public String getNote() { return note; }
    public void setNote(String note) { this.note = note; }
    public String getPatientUsername() { return patientUsername; }
    public void setPatientUsername(String patientUsername) { this.patientUsername = patientUsername; }
}