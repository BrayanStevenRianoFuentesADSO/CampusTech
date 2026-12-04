package com.Campusland.campusTech_hub.service;

import com.Campusland.campusTech_hub.dto.WorkshopRequest;
import com.Campusland.campusTech_hub.dto.WorkshopResponse;
import com.Campusland.campusTech_hub.entity.Workshop;
import com.Campusland.campusTech_hub.repository.WorkshopRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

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
                request.maxCapacity()
        );

        Workshop savedWorkshop = workshopRepository.save(workshop);

        return WorkshopResponse.fromEntity(savedWorkshop);
    }
}
