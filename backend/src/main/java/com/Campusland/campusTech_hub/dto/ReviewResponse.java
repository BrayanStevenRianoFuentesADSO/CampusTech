package com.Campusland.campusTech_hub.dto;

import java.time.LocalDateTime;

import com.Campusland.campusTech_hub.entity.Review;

public record ReviewResponse(Long id, String userName, Integer rating,
                             String comment, LocalDateTime createdAt) {
    public static ReviewResponse fromEntity(Review r) {
        return new ReviewResponse(r.getId(), r.getUser().getName(),
                r.getRating(), r.getComment(), r.getCreatedAt());
    }
}
