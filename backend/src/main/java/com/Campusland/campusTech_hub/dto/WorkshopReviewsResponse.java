package com.Campusland.campusTech_hub.dto;

import java.util.List;

public record WorkshopReviewsResponse(double averageRating, long totalReviews,
                                      List<ReviewResponse> reviews) { }

