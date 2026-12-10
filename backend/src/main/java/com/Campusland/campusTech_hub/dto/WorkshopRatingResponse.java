package com.Campusland.campusTech_hub.dto;

import java.util.List;

public record WorkshopRatingResponse(double averageRating, long totalReviews,
                                      List<RatingRequest> reviews) { }

