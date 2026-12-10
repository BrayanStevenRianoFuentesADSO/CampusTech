package com.Campusland.campusTech_hub.service;

import com.Campusland.campusTech_hub.dto.ResourceRequest;
import com.Campusland.campusTech_hub.dto.ResourceResponse;
import com.Campusland.campusTech_hub.entity.Workshop;
import com.Campusland.campusTech_hub.entity.WorkshopResource;
import com.Campusland.campusTech_hub.entity.WorkshopStatus;
import com.Campusland.campusTech_hub.exception.BusinessRuleException;
import com.Campusland.campusTech_hub.exception.ResourceNotFoundException;
import com.Campusland.campusTech_hub.repository.WorkshopRepository;
import com.Campusland.campusTech_hub.repository.WorkshopResourceRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class WorkshopResourceService {

    private final WorkshopResourceRepository workshopResourceRepository;
    private final WorkshopRepository workshopRepository;

    public WorkshopResourceService(WorkshopResourceRepository workshopResourceRepository,
                                   WorkshopRepository workshopRepository) {
        this.workshopResourceRepository = workshopResourceRepository;
        this.workshopRepository = workshopRepository;
    }

    @Transactional
    public ResourceResponse addResource(Long workshopId, ResourceRequest request) {

        Workshop workshop = workshopRepository.findById(workshopId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "No se encontró el taller con ID: " + workshopId));

        if (workshop.getStatus() == WorkshopStatus.CANCELADO) {
            throw new BusinessRuleException(
                    "No se puede agregar material a un taller cancelado");
        }

        WorkshopResource resource = new WorkshopResource(
                request.title(), request.resourceUrl(), workshop);

        return ResourceResponse.fromEntity(workshopResourceRepository.save(resource));
    }

    @Transactional(readOnly = true)
    public List<ResourceResponse> getResourcesByWorkshop(Long workshopId) {

        if (!workshopRepository.existsById(workshopId)) {
            throw new ResourceNotFoundException(
                    "No se encontró el taller con ID: " + workshopId);
        }

        return workshopResourceRepository.findByWorkshopId(workshopId)
                .stream()
                .map(ResourceResponse::fromEntity)
                .toList();
    }
}
