package com.Campusland.campusTech_hub.security;


import com.Campusland.campusTech_hub.dto.ApiErrorResponse;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtException;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import tools.jackson.databind.json.JsonMapper;

import java.io.IOException;
import java.time.Instant;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter{// OncePerRequestFilter facilita la construccion de filtros http y evita que se ejecuten
    //repetidamente dentro del mismo despacho de una peticion

    private final JwtDecoder jwtDecoder;
    private final UserDetailsService userDetailsService;
    private final JsonMapper jsonMapper;

    public JwtAuthenticationFilter(JwtDecoder jwtDecoder, UserDetailsService userDetailsService, JsonMapper jsonMapper) {
        this.jwtDecoder = jwtDecoder;
        this.userDetailsService = userDetailsService;
        this.jsonMapper = jsonMapper;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, //contiene la peticion HTTP que envia el frontend al backend
                                    HttpServletResponse response,//Representa la respuesta HTTP que podemos enviar al cliente o frontend
                                    FilterChain filterChain)//permite continuar hacia los sigientes filtros y si corresponde, hacia el controlador
            throws ServletException, IOException {

        String authHeader= request.getHeader("Authorization");

        if(authHeader==null || !authHeader.startsWith("Bearer ")){
            filterChain.doFilter(request,response);
            return;
        }

        String token=authHeader.substring(7);

        try {
            if(token.isBlank()){
                throw new BadCredentialsException("El token está Vacio");
            }

            Jwt jwt = jwtDecoder.decode(token);

            String email = jwt.getSubject();

            if (email == null || email.isBlank()) {
                throw new BadCredentialsException("El token no contiene una identidad válida");
            }

            UserDetails userDetails = userDetailsService.loadUserByUsername(email);

            UsernamePasswordAuthenticationToken authentication = new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());

            SecurityContextHolder.getContext().setAuthentication(authentication);
        }catch (BadCredentialsException | JwtException |UsernameNotFoundException e){
            SecurityContextHolder.clearContext();
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);

            response.setContentType("application/json");
            response.setCharacterEncoding("UTF-8");
            ApiErrorResponse error= new ApiErrorResponse(
                    Instant.now(),
                    HttpStatus.UNAUTHORIZED.value(),
                    HttpStatus.UNAUTHORIZED.getReasonPhrase(),
                    "Token invalido o expirado",
                    request.getRequestURI()
            );

            response.getWriter().write(jsonMapper.writeValueAsString(error));

            return;
        }
        filterChain.doFilter(request, response);
    }
}
