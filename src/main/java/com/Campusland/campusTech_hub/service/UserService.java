package com.Campusland.campusTech_hub.service;

import com.Campusland.campusTech_hub.dto.UserRequest;
import com.Campusland.campusTech_hub.dto.UserResponse;
import com.Campusland.campusTech_hub.entity.User;
import com.Campusland.campusTech_hub.exception.BusinessRuleException;
import com.Campusland.campusTech_hub.repository.UserRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.validation.annotation.Validated;

import java.nio.charset.StandardCharsets;
import java.util.Locale;

@Service
@Validated
@Transactional(readOnly = true)
public class UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public UserResponse register(@Valid @NotNull UserRequest request){
        String email=request.email().strip().toLowerCase(Locale.ROOT);

        if(userRepository.existsByEmail(email)){
            throw new BusinessRuleException("El correo electronico ya esta registrado");
        }
        if(request.password().getBytes(StandardCharsets.UTF_8).length>72){
            throw new IllegalArgumentException("La contraseña excede la longitud permitida");
        }

        String hash=passwordEncoder.encode(request.password());

        User user= new User(request.name().strip(),email,hash,request.role());

        User savedUser= userRepository.save(user);

        return toResponse(savedUser);
    }

    private UserResponse toResponse(User user){
        return new UserResponse(user.getId(),user.getName(), user.getEmail(),user.getRole());
    }
}
