package com.TE_SpringBoot.MediMarketTE.dao.entities;

import com.TE_SpringBoot.MediMarketTE.enums.Role;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.*;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collection;
import java.util.List;

@Entity
@Table(name ="users")
@AllArgsConstructor @NoArgsConstructor @Getter @Setter @Builder
public class User implements UserDetails {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "FullName is required")
    private String fullName;

    @NotBlank(message = "Email is required")
    @Column(unique = true, nullable = false)
    private String email;

    @Column(nullable = false)
    private String password;

    @NotBlank(message = "Phone is required")
    private String phone;

    @Column(name = "reset_token")
    private String resetToken;

    @Column(name = "reset_token_expiration")
    private LocalDateTime resetTokenExpiration;


    @Enumerated(EnumType.STRING)
    private Role role;

    @OneToMany(mappedBy = "user", fetch = FetchType.LAZY, cascade = CascadeType.ALL)
    private List<Produit> produits= new ArrayList<>();

    @OneToOne(mappedBy="user", cascade = CascadeType.ALL,orphanRemoval = true)
    private Panier panier;

    @OneToMany(mappedBy = "user", fetch = FetchType.LAZY, cascade = CascadeType.ALL)
    private List<Commande> commandes= new ArrayList<>();

//    @OneToMany(mappedBy = "user", fetch = FetchType.LAZY, cascade = CascadeType.ALL)
//    private List<Avis> avis= new ArrayList<>();


    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority(role.name()));
    }

    @Override
    public String getUsername() {
        return email;
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return true;
    }

}


    // Relation OneToMany avec Reclamation
//    @OneToMany(mappedBy = "user", fetch = FetchType.LAZY)
//    private List<Reclamation> reclamations;

//    @OneToMany(mappedBy = "user" , fetch = FetchType.LAZY)
//    private List<Avis> avis;

//    @OneToMany(mappedBy = "user")
//    private List<Commande> commandes;

//    @OneToMany(mappedBy = "user")
//    private List<Notification> notifications;

