package com.Campusland.campusTech_hub.dto;

import jakarta.validation.constraints.NotNull;

public record AttendanceRequest(

        @NotNull
        Boolean attended
) {
}
