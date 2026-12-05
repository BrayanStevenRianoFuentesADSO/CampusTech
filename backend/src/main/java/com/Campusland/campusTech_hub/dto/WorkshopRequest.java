package com.Campusland.campusTech_hub.dto;

import jakarta.validation.constraints.*;

import java.time.LocalDateTime;

public record WorkshopRequest(

        @NotBlank(message = "El título es obligatorio")
        @Size(max = 150, message = "El título no puede superar los 150 caracteres")
        String title,

        @NotBlank(message = "La descripción es obligatoria")
        String description,

        @NotBlank(message = "El nombre del mentor es obligatorio")
        @Size(max = 150, message = "El nombre del mentor no puede superar los 150 caracteres")
        String mentorName,

        @NotBlank(message = "La categoría es obligatoria")
        @Size(max = 100, message = "La categoría no puede superar los 100 caracteres")
        String category,

        @NotNull(message = "La fecha y hora son obligatorias")
        @Future(message = "La fecha del taller debe ser futura")
        LocalDateTime scheduledAt,

        @NotNull(message = "La capacidad máxima es obligatoria")
        @Positive(message = "La capacidad máxima debe ser mayor que cero")
        Integer maxCapacity

) {
}
