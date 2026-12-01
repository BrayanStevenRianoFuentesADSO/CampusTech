package com.Campusland.campusTech_hub.dto;


import com.Campusland.campusTech_hub.entity.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record UserRequest(
        @NotBlank
        @Size(max = 150)
        String name,

        @Email
        @NotBlank
        @Size(max = 254)
        String email,

        @NotBlank
        @Size(min = 12, max = 72)
        String password,

        @NotNull
        Role role
        )
{}
