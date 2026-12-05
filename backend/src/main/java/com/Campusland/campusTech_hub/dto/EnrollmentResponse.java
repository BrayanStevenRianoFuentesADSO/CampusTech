package com.Campusland.campusTech_hub.dto;

import com.Campusland.campusTech_hub.entity.Enrollment;

import java.time.LocalDateTime;

public record EnrollmentResponse(

        Long id,
        LocalDateTime enrolledAt,
        WorkshopResponse workshop

) {

    public static EnrollmentResponse fromEntity(Enrollment enrollment) {

        return new EnrollmentResponse(
                enrollment.getId(),
                enrollment.getEnrolledAt(),
                WorkshopResponse.fromEntity(enrollment.getWorkshop())
        );
    }
}