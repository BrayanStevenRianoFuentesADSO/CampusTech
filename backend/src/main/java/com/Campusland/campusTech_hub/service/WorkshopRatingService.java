package com.Campusland.campusTech_hub.service;

import com.Campusland.campusTech_hub.dto.RatingRequest;
import com.Campusland.campusTech_hub.dto.RatingResponse;
import com.Campusland.campusTech_hub.entity.User;
import com.Campusland.campusTech_hub.entity.Workshop;
import com.Campusland.campusTech_hub.entity.WorkshopRating;
import com.Campusland.campusTech_hub.entity.WorkshopStatus;
import com.Campusland.campusTech_hub.exception.BusinessRuleException;
import com.Campusland.campusTech_hub.exception.ResourceNotFoundException;
import com.Campusland.campusTech_hub.repository.EnrollmentRepository;
import com.Campusland.campusTech_hub.repository.UserRepository;
import com.Campusland.campusTech_hub.repository.WorkshopRatingRepository;
import com.Campusland.campusTech_hub.repository.WorkshopRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class WorkshopRatingService {

    private final WorkshopRatingRepository workshopRatingRepository;
    private final WorkshopRepository workshopRepository;
    private final UserRepository userRepository;
    private final EnrollmentRepository enrollmentRepository;

    public WorkshopRatingService(WorkshopRatingRepository workshopRatingRepository,
                                 WorkshopRepository workshopRepository,
                                 UserRepository userRepository,
                                 EnrollmentRepository enrollmentRepository) {
        this.workshopRatingRepository = workshopRatingRepository;
        this.workshopRepository = workshopRepository;
        this.userRepository = userRepository;
        this.enrollmentRepository = enrollmentRepository;
    }

    @Transactional
    public RatingResponse rateWorkshop(Long workshopId, String email, RatingRequest request) {

        Workshop workshop = workshopRepository.findById(workshopId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "No se encontró el taller con ID: " + workshopId));

        if (workshop.getStatus() != WorkshopStatus.FINALIZADO) {
            throw new BusinessRuleException(
                    "Solo se pueden calificar talleres en estado FINALIZADO");
        }

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "No se encontró el usuario autenticado"));

        if (!enrollmentRepository.existsByUserIdAndWorkshopId(user.getId(), workshopId)) {
            throw new BusinessRuleException(
                    "Solo los usuarios inscritos en el taller pueden calificarlo");
        }

        WorkshopRating rating = new WorkshopRating(
                request.score(),
                request.comment(),
                workshop,
                user
        );

        WorkshopRating savedRating = workshopRatingRepository.save(rating);

        return RatingResponse.fromEntity(savedRating);
    }
}
