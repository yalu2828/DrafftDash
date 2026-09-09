package com.example.demo.config;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import lombok.RequiredArgsConstructor;

@Configuration
@EnableMethodSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;
    private final AuthenticationProvider authenticationProvider;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
            .csrf(csrf -> csrf.disable())

            .cors(Customizer.withDefaults())

            .sessionManagement(session ->
                session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))

            .authenticationProvider(authenticationProvider)

            .authorizeHttpRequests(auth -> auth

                // ==========================
                // PUBLIC ENDPOINTS
                // ==========================
                .requestMatchers(
                        "/api/auth/login",
                        "/api/auth/register",
                        "/swagger-ui/**",
                        "/swagger-ui.html",
                        "/v3/api-docs/**"
                ).permitAll()

                // ==========================
                // DOCUMENTS
                // ==========================

                .requestMatchers(HttpMethod.GET, "/api/documents/**")
                    .hasAnyRole(
                        "CONTENT_CREATOR",
                        "QUALITY_REVIEWER",
                        "PROJECT_DIRECTOR",
                        "GUEST_OBSERVER"
                    )

                .requestMatchers(HttpMethod.POST, "/api/documents")
                    .hasRole("CONTENT_CREATOR")

                .requestMatchers(HttpMethod.PUT, "/api/documents/**")
                    .hasRole("CONTENT_CREATOR")

                .requestMatchers(HttpMethod.DELETE, "/api/documents/**")
                    .hasRole("CONTENT_CREATOR")

                .requestMatchers(HttpMethod.POST, "/api/documents/*/submit")
                    .hasRole("CONTENT_CREATOR")

                .requestMatchers(HttpMethod.POST, "/api/documents/*/retract")
                    .hasRole("CONTENT_CREATOR")

                .requestMatchers(HttpMethod.POST, "/api/documents/*/archive")
                    .hasRole("PROJECT_DIRECTOR")

                // ==========================
                // WORKSPACES
                // ==========================

                .requestMatchers(HttpMethod.GET, "/api/workspaces/**")
                    .hasAnyRole(
                        "CONTENT_CREATOR",
                        "QUALITY_REVIEWER",
                        "PROJECT_DIRECTOR",
                        "GUEST_OBSERVER"
                    )

                .requestMatchers(HttpMethod.POST, "/api/workspaces")
                    .hasRole("PROJECT_DIRECTOR")

                .requestMatchers(HttpMethod.POST, "/api/workspaces/*/members")
                    .hasRole("PROJECT_DIRECTOR")

                .requestMatchers(HttpMethod.PUT, "/api/workspaces/**")
                    .hasRole("PROJECT_DIRECTOR")

                .requestMatchers(HttpMethod.DELETE, "/api/workspaces/**")
                    .hasRole("PROJECT_DIRECTOR")

                // ==========================
                // REVIEWS
                // ==========================

                .requestMatchers("/api/reviews/pending")
                    .hasRole("QUALITY_REVIEWER")

                .requestMatchers("/api/reviews/all-pending")
                    .hasRole("PROJECT_DIRECTOR")

                .requestMatchers(HttpMethod.GET, "/api/reviews/**")
                    .hasAnyRole(
                        "QUALITY_REVIEWER",
                        "PROJECT_DIRECTOR"
                    )

                .requestMatchers(HttpMethod.POST, "/api/reviews/*/decision")
                    .hasAnyRole(
                        "QUALITY_REVIEWER",
                        "PROJECT_DIRECTOR"
                    )

                .requestMatchers(HttpMethod.POST, "/api/reviews/*/escalate")
                    .hasRole("QUALITY_REVIEWER")

                // ==========================
                // VERSIONS
                // ==========================

                .requestMatchers("/api/versions/**")
                    .hasAnyRole(
                        "CONTENT_CREATOR",
                        "QUALITY_REVIEWER",
                        "PROJECT_DIRECTOR",
                        "GUEST_OBSERVER"
                    )

                // ==========================
                // AUDIT LOGS
                // ==========================

                .requestMatchers(HttpMethod.GET, "/api/audit/**")
                    .hasAnyRole(
                        "CONTENT_CREATOR",
                        "QUALITY_REVIEWER",
                        "PROJECT_DIRECTOR",
                        "GUEST_OBSERVER"
                    )

                .requestMatchers(HttpMethod.POST, "/api/audit/export")
                    .hasRole("PROJECT_DIRECTOR")

                // ==========================
                // EVERYTHING ELSE
                // ==========================
                .anyRequest().authenticated()
            )

            .addFilterBefore(
                jwtAuthenticationFilter,
                UsernamePasswordAuthenticationFilter.class
            );

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOrigins(List.of(
            "http://localhost:3000",
            "http://localhost:5173"
        ));

        configuration.setAllowedMethods(List.of(
            "GET",
            "POST",
            "PUT",
            "DELETE",
            "PATCH",
            "OPTIONS"
        ));

        configuration.setAllowedHeaders(List.of(
            "Authorization",
            "Content-Type"
        ));

        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", configuration);

        return source;
    }
}