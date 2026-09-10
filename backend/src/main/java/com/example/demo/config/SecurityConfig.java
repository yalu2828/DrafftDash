// // package com.example.demo.config;

// // import java.util.List;

// // import org.springframework.context.annotation.Bean;
// // import org.springframework.context.annotation.Configuration;
// // import org.springframework.http.HttpMethod;
// // import org.springframework.security.authentication.AuthenticationProvider;
// // import org.springframework.security.config.Customizer;
// // import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
// // import org.springframework.security.config.annotation.web.builders.HttpSecurity;
// // import org.springframework.security.config.http.SessionCreationPolicy;
// // import org.springframework.security.web.SecurityFilterChain;
// // import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
// // import org.springframework.web.cors.CorsConfiguration;
// // import org.springframework.web.cors.CorsConfigurationSource;
// // import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

// // import lombok.RequiredArgsConstructor;

// // @Configuration
// // @EnableMethodSecurity
// // @RequiredArgsConstructor
// // public class SecurityConfig {

// //     private final JwtAuthenticationFilter jwtAuthenticationFilter;
// //     private final AuthenticationProvider authenticationProvider;

// //     @Bean
// //     public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

// //         http
// //             .csrf(csrf -> csrf.disable())
// //             .cors(Customizer.withDefaults())
// //             .sessionManagement(session ->
// //                     session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
// //             .authenticationProvider(authenticationProvider)

// //             .authorizeHttpRequests(auth -> auth

// //                 // ================= PUBLIC =================
// //                 .requestMatchers(
// //                         "/api/auth/login",
// //                         "/api/auth/register",
// //                         "/swagger-ui/**",
// //                         "/swagger-ui.html",
// //                         "/v3/api-docs/**"
// //                 ).permitAll()

// //                 // =============== DOCUMENTS =================

// //                 .requestMatchers(HttpMethod.GET, "/api/documents/**")
// //                     .hasAnyRole(
// //                             "GUEST_OBSERVER",
// //                             "CONTENT_CREATOR",
// //                             "QUALITY_REVIEWER",
// //                             "PROJECT_DIRECTOR"
// //                     )

// //                 .requestMatchers(HttpMethod.POST, "/api/documents")
// //                     .hasRole("CONTENT_CREATOR")

// //                 .requestMatchers(HttpMethod.PUT, "/api/documents/**")
// //                     .hasRole("CONTENT_CREATOR")

// //                 .requestMatchers(HttpMethod.DELETE, "/api/documents/**")
// //                     .hasRole("CONTENT_CREATOR")

// //                 .requestMatchers(HttpMethod.POST, "/api/documents/*/submit")
// //                     .hasRole("CONTENT_CREATOR")

// //                 .requestMatchers(HttpMethod.POST, "/api/documents/*/retract")
// //                     .hasRole("CONTENT_CREATOR")

// //                 .requestMatchers(HttpMethod.POST, "/api/documents/*/archive")
// //                     .hasRole("PROJECT_DIRECTOR")

// //                 // =============== WORKSPACES =================

// //                 .requestMatchers(HttpMethod.GET, "/api/workspaces/**")
// //                     .hasAnyRole(
// //                             "GUEST_OBSERVER",
// //                             "CONTENT_CREATOR",
// //                             "QUALITY_REVIEWER",
// //                             "PROJECT_DIRECTOR"
// //                     )

// //                 .requestMatchers(HttpMethod.POST, "/api/workspaces/**")
// //                     .hasRole("PROJECT_DIRECTOR")

// //                 .requestMatchers(HttpMethod.PUT, "/api/workspaces/**")
// //                     .hasRole("PROJECT_DIRECTOR")

// //                 .requestMatchers(HttpMethod.DELETE, "/api/workspaces/**")
// //                     .hasRole("PROJECT_DIRECTOR")

// //                 // =============== REVIEWS =================

// //                 .requestMatchers(HttpMethod.GET, "/api/reviews/pending")
// //                     .hasRole("QUALITY_REVIEWER")

// //                 .requestMatchers(HttpMethod.GET, "/api/reviews/all-pending")
// //                     .hasRole("PROJECT_DIRECTOR")

// //                 .requestMatchers(HttpMethod.GET, "/api/reviews/**")
// //                     .hasAnyRole("QUALITY_REVIEWER", "PROJECT_DIRECTOR")

// //                 .requestMatchers(HttpMethod.POST, "/api/reviews/*/decision")
// //                     .hasAnyRole("QUALITY_REVIEWER", "PROJECT_DIRECTOR")

// //                 .requestMatchers(HttpMethod.POST, "/api/reviews/*/escalate")
// //                     .hasRole("QUALITY_REVIEWER")

// //                 // =============== VERSIONS =================

// //                 .requestMatchers(HttpMethod.GET, "/api/versions/**")
// //                     .hasAnyRole(
// //                             "CONTENT_CREATOR",
// //                             "QUALITY_REVIEWER",
// //                             "PROJECT_DIRECTOR"
// //                     )

// //                 .requestMatchers(HttpMethod.POST, "/api/versions/**")
// //                     .hasRole("CONTENT_CREATOR")

// //                 // =============== AUDIT LOGS =================

// //                 .requestMatchers(HttpMethod.GET, "/api/audit/document/**")
// //                     .hasAnyRole(
// //                             "GUEST_OBSERVER",
// //                             "PROJECT_DIRECTOR"
// //                     )

// //                 .requestMatchers(HttpMethod.GET, "/api/audit/recent")
// //                     .hasRole("PROJECT_DIRECTOR")

// //                 .requestMatchers(HttpMethod.POST, "/api/audit/**")
// //                     .hasRole("PROJECT_DIRECTOR")

// //                 .anyRequest().authenticated()
// //             )

// //             .addFilterBefore(
// //                     jwtAuthenticationFilter,
// //                     UsernamePasswordAuthenticationFilter.class
// //             );

// //         return http.build();
// //     }

// //     @Bean
// //     public CorsConfigurationSource corsConfigurationSource() {

// //         CorsConfiguration configuration = new CorsConfiguration();

// //         configuration.setAllowedOrigins(List.of(
// //                 "http://localhost:3000",
// //                 "http://localhost:5173"
// //         ));

// //         configuration.setAllowedMethods(List.of(
// //                 "GET","POST","PUT","DELETE","PATCH","OPTIONS"
// //         ));

// //         configuration.setAllowedHeaders(List.of("*"));

// //         configuration.setAllowCredentials(true);

// //         UrlBasedCorsConfigurationSource source =
// //                 new UrlBasedCorsConfigurationSource();

// //         source.registerCorsConfiguration("/**", configuration);

// //         return source;
// //     }
// // }

// package com.example.demo.config;

// import java.util.List;

// import org.springframework.context.annotation.Bean;
// import org.springframework.context.annotation.Configuration;
// import org.springframework.http.HttpMethod;
// import org.springframework.security.authentication.AuthenticationProvider;
// import org.springframework.security.config.Customizer;
// import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
// import org.springframework.security.config.annotation.web.builders.HttpSecurity;
// import org.springframework.security.config.http.SessionCreationPolicy;
// import org.springframework.security.web.SecurityFilterChain;
// import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
// import org.springframework.web.cors.CorsConfiguration;
// import org.springframework.web.cors.CorsConfigurationSource;
// import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

// import lombok.RequiredArgsConstructor;

// @Configuration
// @EnableMethodSecurity
// @RequiredArgsConstructor
// public class SecurityConfig {

//     private final JwtAuthenticationFilter jwtAuthenticationFilter;
//     private final AuthenticationProvider authenticationProvider;

//     @Bean
//     public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

//         http
//             .csrf(csrf -> csrf.disable())

//             .cors(Customizer.withDefaults())

//             .sessionManagement(session ->
//                     session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))

//             .authenticationProvider(authenticationProvider)

//             .authorizeHttpRequests(auth -> auth

//                 // ======================================================
//                 // PUBLIC ROUTES
//                 // ======================================================
//                 .requestMatchers(
//                         "/api/auth/login",
//                         "/api/auth/register",
//                         "/swagger-ui/**",
//                         "/swagger-ui.html",
//                         "/v3/api-docs/**"
//                 ).permitAll()

//                 // ======================================================
//                 // DOCUMENTS
//                 // Guest, Creator, Reviewer, Director can VIEW
//                 // ======================================================
//                 .requestMatchers(HttpMethod.GET, "/api/documents/**")
//                     .hasAnyRole(
//                         "CONTENT_CREATOR",
//                         "QUALITY_REVIEWER",
//                         "PROJECT_DIRECTOR",
//                         "GUEST_OBSERVER"
//                     )

//                 // Creator ONLY creates documents
//                 .requestMatchers(HttpMethod.POST, "/api/documents")
//                     .hasRole("CONTENT_CREATOR")

//                 // Creator edits
//                 .requestMatchers(HttpMethod.PUT, "/api/documents/**")
//                     .hasRole("CONTENT_CREATOR")

//                 // Creator deletes
//                 .requestMatchers(HttpMethod.DELETE, "/api/documents/**")
//                     .hasRole("CONTENT_CREATOR")

//                 // Submit / Retract
//                 .requestMatchers(HttpMethod.POST, "/api/documents/*/submit")
//                     .hasRole("CONTENT_CREATOR")

//                 .requestMatchers(HttpMethod.POST, "/api/documents/*/retract")
//                     .hasRole("CONTENT_CREATOR")

//                 // Archive by Director
//                 .requestMatchers(HttpMethod.POST, "/api/documents/*/archive")
//                     .hasRole("PROJECT_DIRECTOR")

//                 // ======================================================
//                 // WORKSPACES
//                 // Everyone can VIEW
//                 // ======================================================
//                 .requestMatchers(HttpMethod.GET, "/api/workspaces/**")
//                     .hasAnyRole(
//                         "CONTENT_CREATOR",
//                         "QUALITY_REVIEWER",
//                         "PROJECT_DIRECTOR",
//                         "GUEST_OBSERVER"
//                     )

//                 // Director ONLY creates workspace
//                 .requestMatchers(HttpMethod.POST, "/api/workspaces")
//                     .hasRole("PROJECT_DIRECTOR")

//                 // Director invites members
//                 .requestMatchers(HttpMethod.POST, "/api/workspaces/*/members")
//                     .hasRole("PROJECT_DIRECTOR")

//                 // Director archives workspace
//                 .requestMatchers(HttpMethod.DELETE, "/api/workspaces/**")
//                     .hasRole("PROJECT_DIRECTOR")

//                 // ======================================================
//                 // VERSION HISTORY
//                 // Everyone except anonymous can VIEW history
//                 // ======================================================
//                 .requestMatchers(HttpMethod.GET, "/api/versions/**")
//                     .hasAnyRole(
//                         "CONTENT_CREATOR",
//                         "QUALITY_REVIEWER",
//                         "PROJECT_DIRECTOR",
//                         "GUEST_OBSERVER"
//                     )

//                 // Creator creates versions
//                 .requestMatchers(HttpMethod.POST, "/api/versions")
//                     .hasRole("CONTENT_CREATOR")

//                 // ======================================================
//                 // REVIEWS
//                 // ======================================================

//                 // Reviewer dashboard
//                 .requestMatchers(HttpMethod.GET, "/api/reviews/pending")
//                     .hasRole("QUALITY_REVIEWER")

//                 // Director dashboard
//                 .requestMatchers(HttpMethod.GET, "/api/reviews/all-pending")
//                     .hasRole("PROJECT_DIRECTOR")

//                 // Review details
//                 .requestMatchers(HttpMethod.GET, "/api/reviews/**")
//                     .hasAnyRole(
//                         "QUALITY_REVIEWER",
//                         "PROJECT_DIRECTOR"
//                     )

//                 // Approve / Reject
//                 .requestMatchers(HttpMethod.POST, "/api/reviews/*/decision")
//                     .hasRole("QUALITY_REVIEWER")

//                 // Escalate
//                 .requestMatchers(HttpMethod.POST, "/api/reviews/*/escalate")
//                     .hasRole("QUALITY_REVIEWER")

//                 // ======================================================
//                 // AUDIT LOGS
//                 // Everyone logged in can VIEW
//                 // Director gets complete logs in service layer.
//                 // ======================================================
//                 .requestMatchers(HttpMethod.GET, "/api/audit/**")
//                     .hasAnyRole(
//                         "CONTENT_CREATOR",
//                         "QUALITY_REVIEWER",
//                         "PROJECT_DIRECTOR",
//                         "GUEST_OBSERVER"
//                     )

//                 // Only backend/service records audit events
//                 .requestMatchers(HttpMethod.POST, "/api/audit/**")
//                     .hasRole("PROJECT_DIRECTOR")

//                 // ======================================================
//                 // ANY OTHER API
//                 // ======================================================
//                 .anyRequest().authenticated()
//             )

//             .addFilterBefore(
//                 jwtAuthenticationFilter,
//                 UsernamePasswordAuthenticationFilter.class
//             );

//         return http.build();
//     }

//     @Bean
//     public CorsConfigurationSource corsConfigurationSource() {

//         CorsConfiguration configuration = new CorsConfiguration();

//         configuration.setAllowedOrigins(List.of(
//                 "http://localhost:3000",
//                 "http://localhost:5173"
//         ));

//         configuration.setAllowedMethods(List.of(
//                 "GET",
//                 "POST",
//                 "PUT",
//                 "DELETE",
//                 "PATCH",
//                 "OPTIONS"
//         ));

//         configuration.setAllowedHeaders(List.of(
//                 "Authorization",
//                 "Content-Type"
//         ));

//         configuration.setAllowCredentials(true);

//         UrlBasedCorsConfigurationSource source =
//                 new UrlBasedCorsConfigurationSource();

//         source.registerCorsConfiguration("/**", configuration);

//         return source;
//     }
// }

package com.example.demo.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

// import io.swagger.v3.oas.models.PathItem.HttpMethod;
import org.springframework.http.HttpMethod;

import java.util.Arrays;
import java.util.List;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthFilter;
    private final AuthenticationProvider authenticationProvider;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthFilter, AuthenticationProvider authenticationProvider) {
        this.jwtAuthFilter = jwtAuthFilter;
        this.authenticationProvider = authenticationProvider;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .csrf(AbstractHttpConfigurer::disable)
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authenticationProvider(authenticationProvider)
                .authorizeHttpRequests(auth -> auth

    .requestMatchers("/api/auth/**").permitAll()

    .requestMatchers(HttpMethod.GET, "/api/workspaces/**")
        .hasAnyRole("PROJECT_DIRECTOR","CONTENT_CREATOR","QUALITY_REVIEWER","GUEST_OBSERVER")

    .requestMatchers(HttpMethod.POST, "/api/workspaces/**")
        .hasAnyRole("PROJECT_DIRECTOR","CONTENT_CREATOR")

    .requestMatchers(HttpMethod.PUT, "/api/workspaces/**")
        .hasRole("PROJECT_DIRECTOR")

    .requestMatchers(HttpMethod.DELETE, "/api/workspaces/**")
        .hasRole("PROJECT_DIRECTOR")

    .requestMatchers(HttpMethod.GET, "/api/documents/**")
        .hasAnyRole("PROJECT_DIRECTOR","CONTENT_CREATOR","QUALITY_REVIEWER","GUEST_OBSERVER")

    .requestMatchers(HttpMethod.POST, "/api/documents/**")
        .hasRole("CONTENT_CREATOR")

    .requestMatchers(HttpMethod.PUT, "/api/documents/**")
        .hasRole("CONTENT_CREATOR")

    .requestMatchers(HttpMethod.GET, "/api/reviews/**")
        .hasAnyRole("QUALITY_REVIEWER","PROJECT_DIRECTOR")

    .requestMatchers(HttpMethod.POST, "/api/reviews/**")
        .hasAnyRole("QUALITY_REVIEWER","PROJECT_DIRECTOR")

    .requestMatchers(HttpMethod.GET, "/api/audit/**")
        .hasRole("PROJECT_DIRECTOR")

    .anyRequest().authenticated()
)
                .headers(headers -> headers.frameOptions(frame -> frame.disable()))
                .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOriginPatterns(List.of("*"));
        config.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"));
        config.setAllowedHeaders(Arrays.asList("Authorization", "Content-Type", "X-Requested-With", "Accept"));
        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }
}