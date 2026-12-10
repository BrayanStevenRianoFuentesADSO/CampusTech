package com.Campusland.campusTech_hub.controller;

import com.Campusland.campusTech_hub.dto.EnrollmentResponse;
import com.Campusland.campusTech_hub.dto.EnrollmentAttendeeResponse;
import com.Campusland.campusTech_hub.service.EnrollmentService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@Tag(
        name = "Inscripciones",
        description = "Gestión de inscripciones, cupos y asistentes a talleres"
)

@SecurityRequirement(name = "bearerAuth")

public class EnrollmentController {

    private final EnrollmentService enrollmentService;

    @PostMapping("/workshops/{workshopId}/enroll")
    @Operation(
            summary = "Inscribirse en un taller",
            description = "Permite a un USER inscribirse en un taller programado con cupos disponibles"
    )
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Inscripción realizada correctamente"),
            @ApiResponse(responseCode = "401", description = "Usuario no autenticado"),
            @ApiResponse(responseCode = "403", description = "Acceso denegado"),
            @ApiResponse(responseCode = "404", description = "Taller o usuario no encontrado"),
            @ApiResponse(responseCode = "409", description = "Inscripción duplicada, taller no programado o sin cupos")
    })
    public ResponseEntity<EnrollmentResponse> enroll(
            @PathVariable("workshopId") Long workshopId,
            Authentication authentication) {

        EnrollmentResponse response = enrollmentService.enroll(
                workshopId,
                authentication.getName()
        );

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(response);
    }

    @GetMapping("workshops/{workshopId}/enroll/{userId}/attendance")
    @Operation(summary = "Buscar inscripcion de usuario",
            description= "permite a un ADMIN buscar la inscripcion de un usuario en un taller"
    )
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Inscripcion encontrada"),
            @ApiResponse(responseCode = "401", description = "Usuario no autenticado"),
            @ApiResponse(responseCode = "403", description = "Acceso denegado"),
            @ApiResponse(responseCode = "404", description = "Taller o usuario no encontrado"),

    })
    public ResponseEntity<EnrollmentAttendeeResponse>(
            @PathVariable("workshopId") Long workshopId,
    Authentication authentication){
        EnrollmentAttendeeResponse response=
    }



    @GetMapping("/enrollments/my")
    @Operation(
            summary = "Consultar mis inscripciones",
            description = "Devuelve las inscripciones del USER autenticado"
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Consulta realizada correctamente"),
            @ApiResponse(responseCode = "401", description = "Usuario no autenticado"),
            @ApiResponse(responseCode = "403", description = "Acceso denegado"),
            @ApiResponse(responseCode = "404", description = "Usuario no encontrado")
    })
    public ResponseEntity<List<EnrollmentResponse>> getMyEnrollments(
            Authentication authentication) {

        return ResponseEntity.ok(
                enrollmentService.getMyEnrollments(
                        authentication.getName()
                )
        );
    }

    @DeleteMapping("/workshops/{workshopId}/enroll")
    @Operation(
            summary = "Cancelar una inscripción",
            description = "Permite a un USER cancelar su inscripción en un taller programado y liberar el cupo"
    )
    @ApiResponses({
            @ApiResponse(responseCode = "204", description = "Inscripción cancelada correctamente"),
            @ApiResponse(responseCode = "401", description = "Usuario no autenticado"),
            @ApiResponse(responseCode = "403", description = "Acceso denegado"),
            @ApiResponse(responseCode = "404", description = "Taller, usuario o inscripción no encontrada"),
            @ApiResponse(responseCode = "409", description = "No se permite cancelar la inscripción")
    })
    public ResponseEntity<Void> cancelEnrollment(
            @PathVariable("workshopId") Long workshopId,
            Authentication authentication) {

        enrollmentService.cancelEnrollment(
                workshopId,
                authentication.getName()
        );

        return ResponseEntity.noContent().build();
    }

    @GetMapping("/workshops/{workshopId}/enrollments")
    @Operation(
            summary = "Consultar asistentes de un taller",
            description = "Permite al ADMIN consultar los usuarios inscritos en un taller"
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Listado obtenido correctamente"),
            @ApiResponse(responseCode = "401", description = "Usuario no autenticado"),
            @ApiResponse(responseCode = "403", description = "Acceso denegado"),
            @ApiResponse(responseCode = "404", description = "Taller no encontrado")
    })
    public ResponseEntity<List<EnrollmentAttendeeResponse>> getWorkshopAttendees(
            @PathVariable("workshopId") Long workshopId) {

        return ResponseEntity.ok(
                enrollmentService.getWorkshopAttendees(workshopId)
        );
    }
}