package com.Campusland.campusTech_hub.service;

import com.Campusland.campusTech_hub.dto.TokenResponse;
import com.Campusland.campusTech_hub.entity.User;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
public class JwtService {

    private final JwtEncoder jwtEncoder;
    private final String issuer;
    private final String audience;
    private final long ttlSeconds;

    public JwtService(JwtEncoder jwtEncoder,
                      @Value("${app.jwt.issuer}") String issuer,
                      @Value("${app.jwt.audience}") String audience,
                      @Value("${app.jwt.ttl-seconds}") long ttlSeconds) {
        if(ttlSeconds<=0 || ttlSeconds>3600){
            throw new IllegalArgumentException("La duracion del JWT debe estar entre 1 y 3600 segundos");
        }
        this.jwtEncoder = jwtEncoder;
        this.issuer = issuer;
        this.audience = audience;
        this.ttlSeconds = ttlSeconds;
    }

    public TokenResponse generate(User user){
        Instant now= Instant.now();

        JwtClaimsSet claims= JwtClaimsSet.builder()
                .issuer(issuer)
                .audience(List.of(audience))
                .subject(user.getEmail())
                .issuedAt(now)
                .expiresAt(now.plusSeconds(ttlSeconds))
                .claim("roles", List.of(user.getRole().name()))
                .build();

        JwsHeader header= JwsHeader
                .with(MacAlgorithm.HS256)
                .build();

        String token= jwtEncoder.encode(JwtEncoderParameters.from(header,claims)).getTokenValue();

        return new TokenResponse(token,"Bearer",ttlSeconds,user.getEmail(), user.getName(),user.getRole());
    }
}
