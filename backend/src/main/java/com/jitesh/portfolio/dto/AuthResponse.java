package com.jitesh.portfolio.dto;

public record AuthResponse(
        String token,
        String username,
        String fullName,
        String email,
        long expiresInMs
) {}
