package com.Campusland.campusTech_hub.repository;

import com.Campusland.campusTech_hub.entity.Enrollment;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EnrollmentRepository
        extends JpaRepository<Enrollment, Long> {

    boolean existsByUser_IdAndWorkshop_Id(
            Long userId, Long workshopId
    );

    boolean existsByUserIdAndWorkshopId(
            Long userId, Long workshopId
    );

    Optional<Enrollment> findByUser_IdAndWorkshop_Id(
            Long userId, Long workshopId
    );

    List<Enrollment> findByUser_IdOrderByEnrolledAtDesc(
            Long userId
    );

    List<Enrollment> findByWorkshop_IdOrderByEnrolledAtAsc(
            Long workshopId
    );
}
