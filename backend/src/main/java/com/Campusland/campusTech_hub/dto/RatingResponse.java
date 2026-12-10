package com.Campusland.campusTech_hub.dto;

import com.Campusland.campusTech_hub.entity.WorkshopRating;

public record RatingResponse(

        Long id,
        Integer score,
        String comment,
        Long workshopId,
        Long userId

) {

    public static RatingResponse fromEntity(WorkshopRating rating) {
        return new RatingResponse(
                rating.getId(),
                rating.getScore(),
                rating.getComment(),
                rating.getWorkshop().getId(),
                rating.getUser().getId()
        );
    }
}
