package com.Campusland.campusTech_hub.dto;


import jakarta.validation.constraints.NotNull;

public record UserStatusRequest(
        @NotNull
        Boolean active
) {
}
