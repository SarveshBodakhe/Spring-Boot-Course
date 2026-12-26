package com.sarvesh.spring_security_project.repository;

import com.sarvesh.spring_security_project.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepo extends JpaRepository<User, Integer> {
    User findByUsername(String username);
}
