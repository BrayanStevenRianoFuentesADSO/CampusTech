package com.Campusland.campusTech_hub.service;

import com.Campusland.campusTech_hub.dto.WorkshopRequest;
import com.Campusland.campusTech_hub.dto.WorkshopResponse;
import com.Campusland.campusTech_hub.dto.WorkshopUpdateRequest;
import com.Campusland.campusTech_hub.dto.WorkshopStatusRequest;
import com.Campusland.campusTech_hub.entity.Workshop;
import com.Campusland.campusTech_hub.entity.WorkshopStatus;
import com.Campusland.campusTech_hub.repository.WorkshopRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.Campusland.campusTech_hub.exception.ResourceNotFoundException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class WorkshopService {

    private final WorkshopRepository workshopRepository;

    @Transactional
    public WorkshopResponse createWorkshop(WorkshopRequest request) {

        Workshop workshop = new Workshop(
                request.title(),
                request.description(),
                request.mentorName(),
                request.category(),
                request.scheduledAt(),
                request.maxCapacity());

        Workshop savedWorkshop = workshopRepository.save(workshop);

        return WorkshopResponse.fromEntity(savedWorkshop);
    }

    @Transactional(readOnly = true)
    public List<WorkshopResponse> getAllWorkshops(
            WorkshopStatus status,
            String category) {

        List<Workshop> workshops;

        boolean hasCategory = category != null && !category.isBlank();

        if (status != null && hasCategory) {

            workshops = workshopRepository
                    .findByStatusAndCategoryIgnoreCase(
                            status, category.trim());

        } else if (status != null) {

            workshops = workshopRepository.findByStatus(status);

        } else if (hasCategory) {

            workshops = workshopRepository
                    .findByCategoryIgnoreCase(category.trim());

        } else {

            workshops = workshopRepository.findAll();
        }

        return workshops.stream()
                .map(WorkshopResponse::fromEntity)
                .toList();
    }

    @Transactional(readOnly = true)
    public WorkshopResponse getWorkshopById(Long id) {

        Workshop workshop = findWorkshopOrThrow(id);

        return WorkshopResponse.fromEntity(workshop);
    }

    @Transactional
    public WorkshopResponse updateWorkshop(
            Long id,
            WorkshopUpdateRequest request) {

        Workshop workshop = findWorkshopForUpdateOrThrow(id);

        workshop.updateInformation(
                request.title(),
                request.description(),
                request.mentorName(),
                request.category(),
                request.scheduledAt(),
                request.maxCapacity());

        return WorkshopResponse.fromEntity(workshop);
    }

    @Transactional
    public WorkshopResponse updateWorkshopStatus(
            Long id,
            WorkshopStatusRequest request) {

        Workshop workshop = findWorkshopForUpdateOrThrow(id);

        workshop.changeStatus(request.status());

        return WorkshopResponse.fromEntity(workshop);
    }

    private Workshop findWorkshopOrThrow(Long id) {
        return workshopRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "No se encontró el taller con ID: " + id));
    }
    private Workshop findWorkshopForUpdateOrThrow(Long id) {

        return workshopRepository.findByIdForUpdate(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "No se encontró el taller con ID: " + id));
    }
}
