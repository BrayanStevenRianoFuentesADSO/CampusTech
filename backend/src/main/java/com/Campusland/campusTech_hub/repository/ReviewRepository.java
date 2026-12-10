package com.Campusland.campusTech_hub.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.Campusland.campusTech_hub.entity.WorkshopRating;

@Repository
public interface ReviewRepository extends JpaRepository<WorkshopRating, Long> {

    boolean existsByUser_IdAndWorkshop_Id(Long userId, Long workshopId);

    List<WorkshopRating> findByWorkshop_IdOrderByCreatedAtDesc(Long workshopId);

    @Query("SELECT AVG(r.rating) FROM Review r WHERE r.workshop.id = :workshopId")
    Double findAverageRatingByWorkshopId(@Param("workshopId") Long workshopId);
}