package com.Campusland.campusTech_hub.config;

import com.Campusland.campusTech_hub.dto.UserRequest;
import com.Campusland.campusTech_hub.entity.Role;
import com.Campusland.campusTech_hub.repository.UserRepository;
import com.Campusland.campusTech_hub.service.UserService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {
    private final UserRepository userRepository;
    private final UserService userService;

    public DataInitializer(UserRepository userRepository, UserService userService) {
        this.userRepository = userRepository;
        this.userService = userService;
    }

    @Bean
    public CommandLineRunner initializeAdmin(@Value("${app.admin.name}") String name,
                                             @Value("${app.admin.email}") String email,
                                             @Value("${app.admin.password}") String password){
        return args -> {
            if(!userRepository.existsByRole(Role.ADMIN)){
            System.out.println("No existe un administrador. Creando administrador inicial.");
                UserRequest user= new UserRequest(name, email, password, Role.ADMIN);
                userService.registrar(user);
            }
        };
    }

}
