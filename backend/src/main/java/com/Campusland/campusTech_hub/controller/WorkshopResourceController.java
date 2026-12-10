package com.Campusland.campusTech_hub.controller;

import com.Campusland.campusTech_hub.dto.ResourceRequest;
import com.Campusland.campusTech_hub.dto.ResourceResponse;
import com.Campusland.campusTech_hub.service.WorkshopResourceService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/workshops/{workshopId}/resources")
@RequiredArgsConstructor
@Tag(
        name = "Recursos",
        description = "Material de apoyo asociado a cada taller"
)
@SecurityRequirement(name = "bearerAuth")
public class WorkshopResourceController {

    private final WorkshopResourceService workshopResourceService;

    @PostMapping
    @Operation(summary = "Agregar material de apoyo a un taller")
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Material agregado correctamente"),
            @ApiResponse(responseCode = "400", description = "Datos inválidos"),
            @ApiResponse(responseCode = "401", description = "Usuario no autenticado"),
            @ApiResponse(responseCode = "403", description = "Acceso denegado"),
            @ApiResponse(responseCode = "404", description = "Taller no encontrado"),
            @ApiResponse(responseCode = "409", description = "El taller está cancelado")
    })
    public ResponseEntity<ResourceResponse> addResource(
            @PathVariable("workshopId") Long workshopId,
            @Valid @RequestBody ResourceRequest request) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(workshopResourceService.addResource(workshopId, request));
    }

    @GetMapping
    @Operation(summary = "Listar materiales de un taller")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Listado obtenido correctamente"),
            @ApiResponse(responseCode = "401", description = "Usuario no autenticado"),
            @ApiResponse(responseCode = "404", description = "Taller no encontrado")
    })
    public ResponseEntity<List<ResourceResponse>> getResources(
            @PathVariable("workshopId") Long workshopId) {

        return ResponseEntity.ok(
                workshopResourceService.getResourcesByWorkshop(workshopId));
    }
}
