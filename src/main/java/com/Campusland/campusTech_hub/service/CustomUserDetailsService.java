package com.Campusland.campusTech_hub.service;

import com.Campusland.campusTech_hub.entity.User;
import com.Campusland.campusTech_hub.repository.UserRepository;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Locale;

@Service
public class CustomUserDetailsService implements UserDetailsService {
    private final UserRepository userRepository;

    public CustomUserDetailsService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String email)throws UsernameNotFoundException{
        String emailcorrect= email.strip().toLowerCase(Locale.ROOT);

        User user= userRepository.findByEmail(emailcorrect).orElseThrow(()->new UsernameNotFoundException("no se encontro un usuario"));

        return org.springframework.security.core.userdetails.User
                .withUsername(user.getEmail())
                .password(user.getPasswordHash())
                .roles(user.getRole().name())
                .build();
    }
}
