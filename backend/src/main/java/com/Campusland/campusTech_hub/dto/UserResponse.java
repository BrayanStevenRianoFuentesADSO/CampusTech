package com.Campusland.campusTech_hub.dto;

import com.Campusland.campusTech_hub.entity.Role;

public record UserResponse(
        Long id,
        String name,
        String email,
        Role role,
        Boolean active
) {
}
