package com.Campusland.campusTech_hub.controller;

import com.Campusland.campusTech_hub.dto.UserRequest;
import com.Campusland.campusTech_hub.dto.UserResponse;
import com.Campusland.campusTech_hub.dto.UserStatusRequest;
import com.Campusland.campusTech_hub.entity.User;
import com.Campusland.campusTech_hub.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@Tag(
        name = "Usuarios",
        description = "Administración y registro interno de usuarios"
)
@SecurityRequirement(name = "bearerAuth")
public class UserController {
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping
    @Operation(
            summary = "Registrar usuario",
            description = "Permite al administrador registrar nuevos usuarios en el sistema"
    )
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Usuario creado exitosamente"),
            @ApiResponse(responseCode = "400", description = "Datos inválidos"),
            @ApiResponse(responseCode = "401", description = "Usuario no autenticado"),
            @ApiResponse(responseCode = "403", description = "Permisos insuficientes"),
            @ApiResponse(responseCode = "409", description = "El correo ya está registrado"),
            @ApiResponse(responseCode = "500", description = "Error interno del servidor")
    })
    public ResponseEntity<UserResponse> createUser(@Valid @RequestBody UserRequest userRequest){
        UserResponse response= userService.register(userRequest);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PatchMapping
    @Operation(summary = "actualziar estado", description = "actualizar el estado")
    @ApiResponses({
             @ApiResponse(responseCode = "200",description = "ok"),
            @ApiResponse(responseCode = "404", description = "fallo")
    })
    public ResponseEntity<UserResponse> validar(@Valid @RequestBody UserStatusRequest request){
        UserResponse response= userService.validar(request);
        return ResponseEntity.status(HttpStatus.OK).body(response);
    }
}
