package com.Campusland.campusTech_hub.dto;


import com.Campusland.campusTech_hub.entity.Role;

public record TokenResponse(
        String accessToken,
        String tokenType,
        long expiresIn,
        String email,
        String name,
        Role role
) {
}
