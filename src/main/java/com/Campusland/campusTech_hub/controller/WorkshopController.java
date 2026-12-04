package com.Campusland.campusTech_hub.controller;

import com.Campusland.campusTech_hub.dto.WorkshopRequest;
import com.Campusland.campusTech_hub.dto.WorkshopResponse;
import com.Campusland.campusTech_hub.service.WorkshopService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/workshops")
@RequiredArgsConstructor
public class WorkshopController {

    private final WorkshopService workshopService;

    @PostMapping
    public ResponseEntity<WorkshopResponse> createWorkshop(
            @Valid @RequestBody WorkshopRequest request) {

        WorkshopResponse response =
                workshopService.createWorkshop(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }
}
