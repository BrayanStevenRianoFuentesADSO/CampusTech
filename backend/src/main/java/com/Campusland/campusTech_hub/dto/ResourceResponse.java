package com.Campusland.campusTech_hub.dto;

import com.Campusland.campusTech_hub.entity.WorkshopResource;

public record ResourceResponse(

        Long id,
        String title,
        String resourceUrl,
        Long workshopId

) {

    public static ResourceResponse fromEntity(WorkshopResource resource) {

        return new ResourceResponse(
                resource.getId(),
                resource.getTitle(),
                resource.getResourceUrl(),
                resource.getWorkshop().getId()
        );
    }
}
