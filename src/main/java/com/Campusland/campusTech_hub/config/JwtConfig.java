package com.Campusland.campusTech_hub.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.oauth2.core.DelegatingOAuth2TokenValidator;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.*;

import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import java.time.Instant;
import java.util.Base64;
import java.util.List;

@Configuration
public class JwtConfig {

    @Bean
    public SecretKey jwtSecretKey(@Value("${app.jwt.secret-base64}") String secretKeyBase64){
        byte[] bytes= Base64.getDecoder().decode(secretKeyBase64);

        if(bytes.length<32){
            throw new IllegalArgumentException("La clave secreta debe tener minimo 32 bytes cambia la clave secreta.");
        }

        return new SecretKeySpec(bytes,"HmacSHA256");
    }

    @Bean
    public JwtEncoder jwtEncoder(SecretKey secretKey){
        return NimbusJwtEncoder
                .withSecretKey(secretKey)
                .algorithm(MacAlgorithm.HS256)
                .build();
    }

    @Bean
    public JwtDecoder jwtDecoder(SecretKey secretKey,
                                 @Value("${app.jwt.issuer}") String issuer,
                                 @Value("${app.jwt.audience}") String audience){

        NimbusJwtDecoder decoder= NimbusJwtDecoder
                .withSecretKey(secretKey)
                .macAlgorithm(MacAlgorithm.HS256)
                .build();

        var validationBase= JwtValidators.createDefaultWithIssuer(issuer);

        var validationAudience= new JwtClaimValidator<List<String>>("aud", aud->aud !=null && aud.contains(audience));

        var expirations= new JwtClaimValidator<Instant>("exp", exp->exp != null);

        decoder.setJwtValidator(new DelegatingOAuth2TokenValidator<>(
                validationBase,
                validationAudience,
                expirations
        )
        );

        return decoder;
    }

}
