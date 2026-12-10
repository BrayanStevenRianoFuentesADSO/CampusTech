package com.Campusland.campusTech_hub.dto;

import java.time.LocalDateTime;

import com.Campusland.campusTech_hub.entity.WorkshopRating;

public record RatingRequest(Long id, String userName, Integer rating,
                             String comment, LocalDateTime createdAt) {
    public static RatingRequest fromEntity(WorkshopRating r) {
        return new RatingRequest(r.getId(), r.getUser().getName(),
                r.getRating(), r.getComment(), r.getCreatedAt());
    }
}
