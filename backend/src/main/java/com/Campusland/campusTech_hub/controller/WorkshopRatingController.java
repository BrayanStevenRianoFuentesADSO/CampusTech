package com.Campusland.campusTech_hub.controller;

import com.Campusland.campusTech_hub.dto.RatingRequest;
import com.Campusland.campusTech_hub.dto.RatingResponse;
import com.Campusland.campusTech_hub.service.WorkshopRatingService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/workshops/{workshopId}/ratings")
@RequiredArgsConstructor
@Tag(
        name = "Calificaciones",
        description = "Calificaciones de usuarios sobre talleres finalizados"
)
@SecurityRequirement(name = "bearerAuth")
public class WorkshopRatingController {

    private final WorkshopRatingService workshopRatingService;

    @PostMapping
    @Operation(
            summary = "Calificar un taller finalizado",
            description = "Permite a un USER inscrito calificar un taller cuyo estado sea FINALIZADO"
    )
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Calificación registrada correctamente"),
            @ApiResponse(responseCode = "400", description = "Datos inválidos (puntaje fuera de 1 a 5 o comentario > 200 caracteres)"),
            @ApiResponse(responseCode = "401", description = "Usuario no autenticado"),
            @ApiResponse(responseCode = "403", description = "Acceso denegado (solo rol USER)"),
            @ApiResponse(responseCode = "404", description = "Taller o usuario no encontrado"),
            @ApiResponse(responseCode = "409", description = "El taller no está FINALIZADO o el usuario no estuvo inscrito")
    })
    public ResponseEntity<RatingResponse> rateWorkshop(
            @PathVariable("workshopId") Long workshopId,
            @Valid @RequestBody RatingRequest request,
            Authentication authentication) {

        RatingResponse response = workshopRatingService.rateWorkshop(
                workshopId,
                authentication.getName(),
                request
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}
