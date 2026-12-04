package com.Campusland.campusTech_hub.controller;

import com.Campusland.campusTech_hub.dto.UserRequest;
import com.Campusland.campusTech_hub.dto.UserResponse;
import com.Campusland.campusTech_hub.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping
    public ResponseEntity<UserResponse> createUser(@Valid @RequestBody UserRequest userRequest){
        UserResponse response= userService.registrar(userRequest);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}
