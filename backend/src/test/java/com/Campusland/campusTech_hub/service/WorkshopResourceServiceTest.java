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
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class WorkshopResourceServiceTest {

    private final WorkshopResourceRepository resourceRepository = mock(WorkshopResourceRepository.class);
    private final WorkshopRepository workshopRepository = mock(WorkshopRepository.class);
    private final WorkshopResourceService service =
            new WorkshopResourceService(resourceRepository, workshopRepository);

    private Workshop workshop;
    private final ResourceRequest request = new ResourceRequest("Repo", "https://github.com/x");

    @BeforeEach
    void setUp() {
        workshop = new Workshop("Spring", "Desc", "Mentor", "Sala 1",
                LocalDateTime.now().plusDays(1), 10);
    }

    @Test
    void addResourceThrows404WhenWorkshopMissing() {
        when(workshopRepository.findById(1L)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> service.addResource(1L, request));
        verify(resourceRepository, never()).save(any());
    }

    @Test
    void addResourceThrows409WhenWorkshopCancelled() {
        workshop.changeStatus(WorkshopStatus.CANCELADO);
        when(workshopRepository.findById(1L)).thenReturn(Optional.of(workshop));
        assertThrows(BusinessRuleException.class, () -> service.addResource(1L, request));
        verify(resourceRepository, never()).save(any());
    }

    @Test
    void addResourceSavesAndMaps() {
        when(workshopRepository.findById(1L)).thenReturn(Optional.of(workshop));
        when(resourceRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));
        ResourceResponse response = service.addResource(1L, request);
        assertEquals("Repo", response.title());
        assertEquals("https://github.com/x", response.resourceUrl());
    }

    @Test
    void getResourcesThrows404WhenWorkshopMissing() {
        when(workshopRepository.existsById(1L)).thenReturn(false);
        assertThrows(ResourceNotFoundException.class, () -> service.getResourcesByWorkshop(1L));
    }

    @Test
    void getResourcesMapsList() {
        when(workshopRepository.existsById(1L)).thenReturn(true);
        when(resourceRepository.findByWorkshopId(1L))
                .thenReturn(List.of(new WorkshopResource("Guia", "https://x/g.pdf", workshop)));
        List<ResourceResponse> list = service.getResourcesByWorkshop(1L);
        assertEquals(1, list.size());
        assertEquals("Guia", list.get(0).title());
    }
}
