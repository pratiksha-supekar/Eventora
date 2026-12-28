
package com.eventora.controller;

import com.eventora.entity.User;
import com.eventora.repository.UserRepository;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping("/profile")
    public ResponseEntity<UserProfile> getMyProfile(
            Authentication authentication) {

        User user = getLoggedInUser(authentication);

        return ResponseEntity.ok(toProfile(user));
    }

    @PutMapping("/profile")
    public ResponseEntity<UserProfile> updateMyProfile(
            Authentication authentication,
            @Valid @RequestBody UpdateProfileRequest request) {

        User user = getLoggedInUser(authentication);

        user.setName(request.name());

        User updatedUser = userRepository.save(user);

        return ResponseEntity.ok(toProfile(updatedUser));
    }

    private User getLoggedInUser(Authentication authentication) {
        return userRepository.findByEmail(authentication.getName())
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));
    }

    private UserProfile toProfile(User user) {
        return new UserProfile(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole().name()
        );
    }

    public record UpdateProfileRequest(
            @NotBlank String name
    ) {}

    public record UserProfile(
            Long id,
            String name,
            String email,
            String role
    ) {}
}
