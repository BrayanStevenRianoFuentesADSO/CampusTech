package com.Campusland.campusTech_hub.dto;

import com.Campusland.campusTech_hub.entity.Enrollment;

import java.time.LocalDateTime;

public record EnrollmentAttendeeResponse(

        Long enrollmentId,
        Long userId,
        String name,
        String email,
        LocalDateTime enrolledAt

) {

    public static EnrollmentAttendeeResponse fromEntity(
            Enrollment enrollment) {

        return new EnrollmentAttendeeResponse(
                enrollment.getId(),
                enrollment.getUser().getId(),
                enrollment.getUser().getName(),
                enrollment.getUser().getEmail(),
                enrollment.getEnrolledAt()
        );
    }
}