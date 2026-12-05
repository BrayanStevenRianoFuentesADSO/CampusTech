package com.Campusland.campusTech_hub.service;

import com.Campusland.campusTech_hub.dto.LoginRequest;
import com.Campusland.campusTech_hub.dto.TokenResponse;
import com.Campusland.campusTech_hub.entity.User;
import com.Campusland.campusTech_hub.repository.UserRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.validation.annotation.Validated;

import java.util.Locale;

@Service
@Validated
@Transactional(readOnly = true)
public class AuthService {
    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final JwtService jwtService;

    public AuthService(AuthenticationManager authenticationManager, UserRepository userRepository, JwtService jwtService) {
        this.authenticationManager = authenticationManager;
        this.userRepository = userRepository;
        this.jwtService = jwtService;
    }


    public TokenResponse login(@NotNull @Valid LoginRequest request){
        String normalizedEmail= request.email().strip().toLowerCase(Locale.ROOT);

        UsernamePasswordAuthenticationToken credentials= new UsernamePasswordAuthenticationToken(normalizedEmail,request.password());

        authenticationManager.authenticate(credentials);

        User user= userRepository.findByEmail(normalizedEmail).orElseThrow(()->new BadCredentialsException("Las credenciales estan incorrectas"));
        return jwtService.generate(user);
    }
}
