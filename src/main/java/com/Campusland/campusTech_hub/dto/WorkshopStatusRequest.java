package com.Campusland.campusTech_hub.dto;

import com.Campusland.campusTech_hub.entity.WorkshopStatus;

import jakarta.validation.constraints.NotNull;

public record WorkshopStatusRequest(

        @NotNull(message = "El estado del taller es obligatorio")
        WorkshopStatus status

) {
}
