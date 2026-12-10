package com.Campusland.campusTech_hub.repository;

import com.Campusland.campusTech_hub.entity.WorkshopResource;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface WorkshopResourceRepository
        extends JpaRepository<WorkshopResource, Long> {

    List<WorkshopResource> findByWorkshopId(Long workshopId);
}
