package com.jitesh.portfolio.controller;

import com.jitesh.portfolio.dto.AuthResponse;
import com.jitesh.portfolio.dto.LoginRequest;
import com.jitesh.portfolio.entity.AdminUser;
import com.jitesh.portfolio.repository.AdminUserRepository;
import com.jitesh.portfolio.security.JwtService;
import jakarta.validation.Valid;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final AdminUserRepository adminUserRepository;
    private final JwtService jwtService;

    public AuthController(
            AuthenticationManager authenticationManager,
            AdminUserRepository adminUserRepository,
            JwtService jwtService
    ) {
        this.authenticationManager = authenticationManager;
        this.adminUserRepository = adminUserRepository;
        this.jwtService = jwtService;
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest request) {
        Authentication auth = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.username().trim(), request.password())
        );
        AdminUser admin = adminUserRepository.findByUsername(auth.getName())
                .orElseThrow();
        String token = jwtService.generateToken(admin.getUsername(), admin.getRole());
        return new AuthResponse(
                token,
                admin.getUsername(),
                admin.getFullName(),
                admin.getEmail(),
                jwtService.getExpirationMs()
        );
    }

    @GetMapping("/me")
    public Map<String, Object> me(Authentication authentication) {
        AdminUser admin = adminUserRepository.findByUsername(authentication.getName())
                .orElseThrow();
        return Map.of(
                "username", admin.getUsername(),
                "fullName", admin.getFullName(),
                "email", admin.getEmail(),
                "role", admin.getRole()
        );
    }
}
