package com.Campusland.campusTech_hub.controller;

import com.Campusland.campusTech_hub.dto.LoginRequest;
import com.Campusland.campusTech_hub.dto.TokenResponse;
import com.Campusland.campusTech_hub.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")

public class AuthController {
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<TokenResponse> login(@Valid @RequestBody LoginRequest loginRequest){
        TokenResponse response=authService.login(loginRequest);

        return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(response);
    }
}
