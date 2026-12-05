package com.Campusland.campusTech_hub.dto;

import com.Campusland.campusTech_hub.entity.Workshop;
import com.Campusland.campusTech_hub.entity.WorkshopStatus;

import java.time.LocalDateTime;

public record WorkshopResponse(

        Long id,
        String title,
        String description,
        String mentorName,
        String category,
        LocalDateTime scheduledAt,
        Integer maxCapacity,
        Integer occupiedSlots,
        Integer availableSlots,
        WorkshopStatus status

) {

    public static WorkshopResponse fromEntity(Workshop workshop) {

        return new WorkshopResponse(
                workshop.getId(),
                workshop.getTitle(),
                workshop.getDescription(),
                workshop.getMentorName(),
                workshop.getCategory(),
                workshop.getScheduledAt(),
                workshop.getMaxCapacity(),
                workshop.getOccupiedSlots(),
                workshop.getAvailableSlots(),
                workshop.getStatus()
        );
    }
}

