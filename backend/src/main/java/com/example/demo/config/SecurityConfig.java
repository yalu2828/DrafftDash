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
                // DOCUMENT APIs
                // ==========================

                // Everyone logged in can view documents
                .requestMatchers(HttpMethod.GET, "/api/documents/**")
                    .hasAnyRole(
                        "CONTENT_CREATOR",
                        "QUALITY_REVIEWER",
                        "PROJECT_DIRECTOR"
                    )

                // Only Content Creator can create documents
                .requestMatchers(HttpMethod.POST, "/api/documents")
                    .hasRole("CONTENT_CREATOR")

                // Creator or Director can update documents
                .requestMatchers(HttpMethod.PUT, "/api/documents/**")
                    .hasAnyRole(
                        "CONTENT_CREATOR",
                        "PROJECT_DIRECTOR"
                    )

                // Creator or Director can delete documents
                .requestMatchers(HttpMethod.DELETE, "/api/documents/**")
                    .hasAnyRole(
                        "CONTENT_CREATOR",
                        "PROJECT_DIRECTOR"
                    )

                // Submit for Review
                .requestMatchers(HttpMethod.POST, "/api/documents/*/submit")
                    .hasRole("CONTENT_CREATOR")

                // ==========================
                // WORKSPACE APIs
                // ==========================

                // View workspace
                .requestMatchers(HttpMethod.GET, "/api/workspaces/**")
                    .hasAnyRole(
                        "CONTENT_CREATOR",
                        "QUALITY_REVIEWER",
                        "PROJECT_DIRECTOR"
                    )

                // Only Director creates workspace
                .requestMatchers(HttpMethod.POST, "/api/workspaces/**")
                    .hasRole("PROJECT_DIRECTOR")

                .requestMatchers(HttpMethod.PUT, "/api/workspaces/**")
                    .hasRole("PROJECT_DIRECTOR")

                .requestMatchers(HttpMethod.DELETE, "/api/workspaces/**")
                    .hasRole("PROJECT_DIRECTOR")

                // ==========================
                // REVIEW APIs
                // ==========================

                // Reviewer sees assigned reviews
                .requestMatchers("/api/reviews/pending")
                    .hasRole("QUALITY_REVIEWER")

                // Director sees all pending reviews
                .requestMatchers("/api/reviews/all-pending")
                    .hasRole("PROJECT_DIRECTOR")

                // Reviewer + Director can approve/reject
                .requestMatchers(HttpMethod.POST, "/api/reviews/*/decision")
                    .hasAnyRole(
                        "QUALITY_REVIEWER",
                        "PROJECT_DIRECTOR"
                    )

                // Reviewer escalates
                .requestMatchers(HttpMethod.POST, "/api/reviews/*/escalate")
                    .hasRole("QUALITY_REVIEWER")

                .requestMatchers(HttpMethod.GET, "/api/reviews/**")
                    .hasAnyRole(
                        "QUALITY_REVIEWER",
                        "PROJECT_DIRECTOR"
                    )

                // ==========================
                // VERSION APIs
                // ==========================
                .requestMatchers("/api/versions/**")
                    .hasAnyRole(
                        "CONTENT_CREATOR",
                        "QUALITY_REVIEWER",
                        "PROJECT_DIRECTOR"
                    )

                // ==========================
                // AUDIT LOGS
                // ==========================
                .requestMatchers("/api/audit/**")
                    .hasRole("PROJECT_DIRECTOR")

                // Everything else needs login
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