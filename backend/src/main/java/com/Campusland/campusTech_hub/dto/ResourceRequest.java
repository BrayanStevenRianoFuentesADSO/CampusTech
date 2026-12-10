package com.Campusland.campusTech_hub.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ResourceRequest(

        @NotBlank(message = "El título es obligatorio")
        @Size(max = 100, message = "El título no puede superar 100 caracteres")
        String title,

        @NotBlank(message = "La URL es obligatoria")
        @Size(max = 255, message = "La URL no puede superar 255 caracteres")
        String resourceUrl

) {
}
