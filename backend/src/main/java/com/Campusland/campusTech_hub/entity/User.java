package com.Campusland.campusTech_hub.entity;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "users")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class User {
     @Id
     @GeneratedValue(strategy = GenerationType.IDENTITY)
     private Long id;

     @Column(length = 150,nullable = false)
     private String name;

     @Column(nullable = false, length = 254, unique = true)
     private String email;

     @Column(nullable = false, length = 256)
     private String passwordHash;

     @Column(nullable = false, length = 20)
     @Enumerated(EnumType.STRING)
     private Role role;

     @Column(nullable = false)
     private Boolean active= true;

    public User(String name, String email, String passwordHash, Role role) {
        this.name = name;
        this.email = email;
        this.passwordHash = passwordHash;
        this.role = role;
    }

    @Transient
    public void updateUserStatus(Boolean active){
        this.active= active;
    }
}
