package com.Campusland.campusTech_hub.service;

import com.Campusland.campusTech_hub.dto.EnrollmentResponse;
import com.Campusland.campusTech_hub.entity.Enrollment;
import com.Campusland.campusTech_hub.entity.User;
import com.Campusland.campusTech_hub.entity.Workshop;
import com.Campusland.campusTech_hub.exception.BusinessRuleException;
import com.Campusland.campusTech_hub.exception.ResourceNotFoundException;
import com.Campusland.campusTech_hub.repository.EnrollmentRepository;
import com.Campusland.campusTech_hub.repository.UserRepository;
import com.Campusland.campusTech_hub.repository.WorkshopRepository;
import com.Campusland.campusTech_hub.dto.EnrollmentAttendeeResponse;
import org.springframework.transaction.annotation.Isolation;
import java.util.List;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;
    private final WorkshopRepository workshopRepository;
    private final UserRepository userRepository;

    @Transactional(isolation = Isolation.READ_COMMITTED)
    public EnrollmentResponse enroll(Long workshopId, String email) {

        User user = findUserOrThrow(email);

        Workshop workshop = findWorkshopForUpdateOrThrow(workshopId);

        if (enrollmentRepository.existsByUser_IdAndWorkshop_Id(
                user.getId(), workshopId)) {

            throw new BusinessRuleException(
                    "El usuario ya está inscrito en este taller");
        }

        workshop.occupySlot();

        Enrollment enrollment = new Enrollment(user, workshop);

        Enrollment savedEnrollment = enrollmentRepository.save(enrollment);

        return EnrollmentResponse.fromEntity(savedEnrollment);
    }

    @Transactional(readOnly = true)
    public List<EnrollmentResponse> getMyEnrollments(String email) {

        User user = findUserOrThrow(email);

        return enrollmentRepository
                .findByUser_IdOrderByEnrolledAtDesc(user.getId())
                .stream()
                .map(EnrollmentResponse::fromEntity)
                .toList();
    }

    @Transactional(isolation = Isolation.READ_COMMITTED)
    public void cancelEnrollment(Long workshopId, String email) {

        User user = findUserOrThrow(email);

        Workshop workshop = findWorkshopForUpdateOrThrow(workshopId);

        Enrollment enrollment = enrollmentRepository
                .findByUser_IdAndWorkshop_Id(user.getId(), workshopId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "El usuario no está inscrito en este taller"));

        workshop.releaseSlot();

        enrollmentRepository.delete(enrollment);
    }

    @Transactional(readOnly = true)
public List<EnrollmentAttendeeResponse> getWorkshopAttendees(
        Long workshopId) {

    if (!workshopRepository.existsById(workshopId)) {

        throw new ResourceNotFoundException(
                "No se encontró el taller con ID: " + workshopId
        );
    }

    return enrollmentRepository
            .findByWorkshop_IdOrderByEnrolledAtAsc(workshopId)
            .stream()
            .map(EnrollmentAttendeeResponse::fromEntity)
            .toList();
}

    private User findUserOrThrow(String email) {

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "No se encontró el usuario autenticado"));
    }

    private Workshop findWorkshopForUpdateOrThrow(Long id) {

        return workshopRepository.findByIdForUpdate(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "No se encontró el taller con ID: " + id));
    }
}