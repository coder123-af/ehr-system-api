package com.ehr.api.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ehr.api.model.User;

public interface UserRepository extends JpaRepository<User, Long> {
    User findByUsername(String username);
}