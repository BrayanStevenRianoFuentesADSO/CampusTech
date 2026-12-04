package com.Campusland.campusTech_hub.repository;

import com.Campusland.campusTech_hub.entity.Role;
import com.Campusland.campusTech_hub.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
     Optional<User> findByEmail(String email);

     boolean existsByEmail(String email);

     boolean existsByRole(Role role);
}
