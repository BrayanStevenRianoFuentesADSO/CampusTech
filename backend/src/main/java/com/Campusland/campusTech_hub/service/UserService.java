package com.Campusland.campusTech_hub.service;

import com.Campusland.campusTech_hub.dto.UserRequest;
import com.Campusland.campusTech_hub.dto.UserResponse;
import com.Campusland.campusTech_hub.dto.UserStatusRequest;
import com.Campusland.campusTech_hub.dto.UserStatusResponse;
import com.Campusland.campusTech_hub.entity.User;
import com.Campusland.campusTech_hub.exception.BusinessRuleException;
import com.Campusland.campusTech_hub.repository.UserRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import org.springframework.data.crossstore.ChangeSetPersister;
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
    private final User user;
    private final UserStatusRequest request;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder, User user, UserStatusRequest request) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.user = user;
        this.request = request;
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


        User users= new User(request.name().strip(),email,hash,request.role());

        User savedUser= userRepository.save(users);

        return toResponse(savedUser);
    }

    @Transactional
    public UserStatusResponse validar (@Valid  UserStatusRequest request, User s){
        Boolean estado= request.active();
        return
    }

    private UserStatusResponse toresponse(UserStatusResponse response){
        return new UserStatusResponse(user.getActive());
    }
    private UserResponse toResponse(User user){
        return new UserResponse(user.getId(),user.getName(), user.getEmail(),user.getRole(),user.getActive());
    }
}
