package com.Campusland.campusTech_hub.config;

import com.Campusland.campusTech_hub.dto.ApiErrorResponse;
import com.Campusland.campusTech_hub.security.JwtAuthenticationFilter;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import tools.jackson.databind.json.JsonMapper;
import jakarta.servlet.DispatcherType;

import java.time.Instant;

@Configuration
public class SecurityConfig {

    @Bean
    public PasswordEncoder passwordEncoder(){
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationProvider authenticationProvider(UserDetailsService userDetailsService, PasswordEncoder passwordEncoder){
        DaoAuthenticationProvider daoAuthenticationProvider= new DaoAuthenticationProvider(userDetailsService);
        daoAuthenticationProvider.setPasswordEncoder(passwordEncoder);
        return daoAuthenticationProvider;
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationProvider authenticationProvider){
        ProviderManager providerManager= new ProviderManager(authenticationProvider);

        return  providerManager;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http,
                                                   JwtAuthenticationFilter jwtAuthenticationFilter,
                                                   AuthenticationProvider authenticationProvider,
                                                   JsonMapper jsonMapper)
                                                    throws Exception{
        http.csrf(csrf->csrf.disable());

        http.sessionManagement(session-> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS));

        http.formLogin(login->login.disable());

        http.httpBasic(httpBasic->httpBasic.disable());

        http.cors(Customizer.withDefaults());

        http.authorizeHttpRequests(auth->auth

                .dispatcherTypeMatchers(DispatcherType.ERROR)
                .permitAll()
                
                .requestMatchers("/swagger-ui.html","/swagger-ui/**","/v3/api-docs","/v3/api-docs/**")
                .permitAll()

                .requestMatchers(HttpMethod.POST,"/api/auth/login")
                .permitAll()

                .requestMatchers(HttpMethod.POST, "/api/users","/api/workshops")
                .hasRole("ADMIN")//crear usuarios y talleres

                .requestMatchers(HttpMethod.PUT,"/api/workshops/{id}")
                .hasRole("ADMIN")//editar taller

                .requestMatchers(HttpMethod.PATCH, "/api/workshops/{id}/status")
                .hasRole("ADMIN")//cambiar estado

                .requestMatchers(HttpMethod.GET,"/api/workshops/{workshopId}/enrollments")
                .hasRole("ADMIN")//consultar asistentes

                .requestMatchers(HttpMethod.GET,"/api/enrollments/my")
                .hasRole("USER")//consultar mis inscripciones

                .requestMatchers(HttpMethod.DELETE, "/api/workshops/{workshopId}/enroll")
                .hasRole("USER")//cancelar inscripcion

                .requestMatchers(HttpMethod.POST,"/api/workshops/{workshopId}/enroll")
                .hasRole("USER")//inscribirse a un taller

                // examen 
                .requestMatchers(HttpMethod.POST, "/api/workshops/{workshopId}/ratings")
                .hasRole("USER")//calificar un taller finalizado
                //

                .requestMatchers(HttpMethod.POST,"/api/workshops/{workshopId}/resources")
                .hasRole("ADMIN")//agregar material de apoyo

                .requestMatchers(HttpMethod.GET,"/api/workshops/{workshopId}/resources")
                .hasAnyRole("ADMIN","USER")//listar material de apoyo

                .requestMatchers(HttpMethod.GET,"/api/workshops")
                .hasAnyRole("ADMIN","USER")//consultar todos los talleres y filtrar

                .requestMatchers(HttpMethod.GET, "/api/workshops/{id}")
                .hasAnyRole("ADMIN","USER")//consultar un taller especifico

                .anyRequest().denyAll()

        );

        http.authenticationProvider(authenticationProvider);
        http.addFilterBefore(
                jwtAuthenticationFilter,
                UsernamePasswordAuthenticationFilter.class
        );
        http.exceptionHandling(exception -> exception
                .authenticationEntryPoint((request, response, authException) -> {

                    response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                    response.setContentType("application/json");
                    response.setCharacterEncoding("UTF-8");

                    ApiErrorResponse error= new ApiErrorResponse(
                            Instant.now(),
                            HttpStatus.UNAUTHORIZED.value(),
                            HttpStatus.UNAUTHORIZED.getReasonPhrase(),
                            "Debe autenticarse para acceder a este recurso",
                            request.getRequestURI()
                    );

                    response.getWriter().write(jsonMapper.writeValueAsString(error));

                })
                .accessDeniedHandler((request, response, accessDeniedException) -> {

                    response.setStatus(HttpServletResponse.SC_FORBIDDEN);
                    response.setContentType("application/json");
                    response.setCharacterEncoding("UTF-8");

                    ApiErrorResponse error= new ApiErrorResponse(
                            Instant.now(),
                            HttpStatus.FORBIDDEN.value(),
                            HttpStatus.FORBIDDEN.getReasonPhrase(),
                            "No tienes permisos",
                            request.getRequestURI()
                    );

                    response.getWriter().write(jsonMapper.writeValueAsString(error));
                })
        );
        return  http.build();
    }

    @Bean
    public FilterRegistrationBean<JwtAuthenticationFilter> jwtFilterRegistration(JwtAuthenticationFilter jwtAuthenticationFilter){
        FilterRegistrationBean<JwtAuthenticationFilter> register= new FilterRegistrationBean<>(jwtAuthenticationFilter);
        register.setEnabled(false);
        return register;
    }
}
