
package com.eventora.service;

import com.eventora.dto.AdminCreationRequest;
import com.eventora.dto.AdminCreationResponse;
import com.eventora.entity.User;
import com.eventora.entity.enums.UserRole;
import com.eventora.repository.UserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AdminManagementService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AdminManagementService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public AdminCreationResponse createAdmin(AdminCreationRequest request) {

        if (userRepository.existsByEmail(request.email())) {
            throw new IllegalStateException(
                    "An account with this email already exists");
        }

        User admin = new User();

        admin.setName(request.name());
        admin.setEmail(request.email());
        admin.setPassword(
                passwordEncoder.encode(request.password())
        );
        admin.setRole(UserRole.ADMIN);

        User savedAdmin = userRepository.save(admin);

        return new AdminCreationResponse(
                savedAdmin.getId(),
                savedAdmin.getName(),
                savedAdmin.getEmail(),
                savedAdmin.getRole().name(),
                "Admin account created successfully"
        );
    }
}
