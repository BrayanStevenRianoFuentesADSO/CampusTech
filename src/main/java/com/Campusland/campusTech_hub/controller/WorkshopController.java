package com.Campusland.campusTech_hub.controller;

import com.Campusland.campusTech_hub.dto.WorkshopRequest;
import com.Campusland.campusTech_hub.dto.WorkshopResponse;
import com.Campusland.campusTech_hub.dto.WorkshopUpdateRequest;
import com.Campusland.campusTech_hub.dto.WorkshopStatusRequest;
import com.Campusland.campusTech_hub.entity.WorkshopStatus;
import com.Campusland.campusTech_hub.service.WorkshopService;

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
@RequestMapping("/api/workshops")
@RequiredArgsConstructor
@Tag(
        name = "Talleres",
        description = "Gestión, consulta y administración de talleres"
)
@SecurityRequirement(name = "bearerAuth")
public class WorkshopController {

    private final WorkshopService workshopService;

    @PostMapping
    @Operation(
            summary = "Crear un taller",
            description = "Permite al administrador crear un nuevo taller con estado PROGRAMADO y cero cupos ocupados."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Taller creado exitosamente"),
            @ApiResponse(responseCode = "400", description = "Datos inválidos"),
            @ApiResponse(responseCode = "401", description = "Usuario no autenticado"),
            @ApiResponse(responseCode = "403", description = "Permisos insuficientes"),
            @ApiResponse(responseCode = "500", description = "Error interno del servidor")
    })
    public ResponseEntity<WorkshopResponse> createWorkshop(
            @Valid @RequestBody WorkshopRequest request) {

        WorkshopResponse response =
                workshopService.createWorkshop(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @GetMapping
    @Operation(
            summary = "Listar y filtrar talleres",
            description = "Permite a los usuarios autenticados consultar todos los talleres o filtrarlos por estado y categoría."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Consulta exitosa"),
            @ApiResponse(responseCode = "400", description = "Filtro inválido"),
            @ApiResponse(responseCode = "401", description = "Usuario no autenticado"),
            @ApiResponse(responseCode = "403", description = "Permisos insuficientes"),
            @ApiResponse(responseCode = "500", description = "Error interno del servidor")
    })
    public ResponseEntity<List<WorkshopResponse>> getAllWorkshops(
            @RequestParam(name = "status", required = false)
            WorkshopStatus status,

            @RequestParam(name = "category", required = false)
            String category) {

        List<WorkshopResponse> response =
                workshopService.getAllWorkshops(status, category);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    @Operation(
            summary = "Consultar un taller por ID",
            description = "Permite consultar la información detallada de un taller, incluyendo sus cupos totales, disponibles y estado operativo."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Taller encontrado"),
            @ApiResponse(responseCode = "400", description = "Identificador inválido"),
            @ApiResponse(responseCode = "401", description = "Usuario no autenticado"),
            @ApiResponse(responseCode = "403", description = "Permisos insuficientes"),
            @ApiResponse(responseCode = "404", description = "Taller no encontrado"),
            @ApiResponse(responseCode = "500", description = "Error interno del servidor")
    })
    public ResponseEntity<WorkshopResponse> getWorkshopById(
            @PathVariable("id") Long id) {

        WorkshopResponse response =
                workshopService.getWorkshopById(id);

        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}")
    @Operation(
            summary = "Actualizar un taller",
            description = "Permite al administrador modificar la información de un taller existente sin alterar su estado ni sus cupos ocupados."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Taller actualizado exitosamente"),
            @ApiResponse(responseCode = "400", description = "Datos inválidos"),
            @ApiResponse(responseCode = "401", description = "Usuario no autenticado"),
            @ApiResponse(responseCode = "403", description = "Permisos insuficientes"),
            @ApiResponse(responseCode = "404", description = "Taller no encontrado"),
            @ApiResponse(responseCode = "409", description = "La capacidad máxima es inferior a los cupos ocupados"),
            @ApiResponse(responseCode = "500", description = "Error interno del servidor")
    })
    public ResponseEntity<WorkshopResponse> updateWorkshop(
            @PathVariable("id") Long id,
            @Valid @RequestBody WorkshopUpdateRequest request) {

        WorkshopResponse response =
                workshopService.updateWorkshop(id, request);

        return ResponseEntity.ok(response);
    }

    @PatchMapping("/{id}/status")
    @Operation(
            summary = "Cambiar el estado de un taller",
            description = "Permite al administrador actualizar el estado operativo de un taller a PROGRAMADO, EN_CURSO, FINALIZADO o CANCELADO."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Estado actualizado exitosamente"),
            @ApiResponse(responseCode = "400", description = "Estado o identificador inválido"),
            @ApiResponse(responseCode = "401", description = "Usuario no autenticado"),
            @ApiResponse(responseCode = "403", description = "Permisos insuficientes"),
            @ApiResponse(responseCode = "404", description = "Taller no encontrado"),
            @ApiResponse(responseCode = "500", description = "Error interno del servidor")
    })
    public ResponseEntity<WorkshopResponse> updateWorkshopStatus(
            @PathVariable("id") Long id,
            @Valid @RequestBody WorkshopStatusRequest request) {

        WorkshopResponse response =
                workshopService.updateWorkshopStatus(id, request);

        return ResponseEntity.ok(response);
    }
}
