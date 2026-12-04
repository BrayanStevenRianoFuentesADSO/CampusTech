package com.Campusland.campusTech_hub.repository;

import com.Campusland.campusTech_hub.entity.Workshop;
import com.Campusland.campusTech_hub.entity.WorkshopStatus;

import jakarta.persistence.LockModeType;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface WorkshopRepository
        extends JpaRepository<Workshop, Long> {

    List<Workshop> findByStatus(WorkshopStatus status);

    List<Workshop> findByCategoryIgnoreCase(String category);

    List<Workshop> findByStatusAndCategoryIgnoreCase(
            WorkshopStatus status, String category
    );

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT w FROM Workshop w WHERE w.id = :id")
    Optional<Workshop> findByIdForUpdate(@Param("id") Long id);
}