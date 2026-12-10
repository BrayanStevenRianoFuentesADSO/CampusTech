package com.Campusland.campusTech_hub.repository;

import com.Campusland.campusTech_hub.entity.WorkshopRating;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface WorkshopRatingRepository
        extends JpaRepository<WorkshopRating, Long> {
}
