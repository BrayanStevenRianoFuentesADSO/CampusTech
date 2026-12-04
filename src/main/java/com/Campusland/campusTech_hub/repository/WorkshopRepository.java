package com.Campusland.campusTech_hub.repository;

import com.Campusland.campusTech_hub.entity.Workshop;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface WorkshopRepository extends JpaRepository<Workshop, Long> {

}