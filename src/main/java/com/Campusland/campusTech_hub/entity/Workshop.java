package com.Campusland.campusTech_hub.entity;

import com.Campusland.campusTech_hub.exception.BusinessRuleException;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "workshops")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Workshop {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false, length = 150)
    private String mentorName;

    @Column(nullable = false, length = 100)
    private String category;

    @Column(nullable = false)
    private LocalDateTime scheduledAt;

    @Column(nullable = false)
    private Integer maxCapacity;

    @Column(nullable = false)
    private Integer occupiedSlots;

    @Column(nullable = false, length = 20)
    @Enumerated(EnumType.STRING)
    private WorkshopStatus status;

    public Workshop(String title, String description,
            String mentorName, String category,
            LocalDateTime scheduledAt,
            Integer maxCapacity) {

        if (maxCapacity == null || maxCapacity <= 0) {
            throw new IllegalArgumentException(
                    "La capacidad máxima debe ser mayor que cero");
        }

        this.title = title;
        this.description = description;
        this.mentorName = mentorName;
        this.category = category;
        this.scheduledAt = scheduledAt;
        this.maxCapacity = maxCapacity;
        this.occupiedSlots = 0;
        this.status = WorkshopStatus.PROGRAMADO;
    }

    @Transient
    public Integer getAvailableSlots() {
        return maxCapacity - occupiedSlots;
    }

    public void updateInformation(
            String title,
            String description,
            String mentorName,
            String category,
            LocalDateTime scheduledAt,
            Integer maxCapacity) {

        if (maxCapacity == null || maxCapacity <= 0) {
            throw new BusinessRuleException(
                    "La capacidad máxima debe ser mayor que cero");
        }

        if (maxCapacity < this.occupiedSlots) {
            throw new BusinessRuleException(
                    "La capacidad máxima no puede ser inferior "
                            + "a los cupos ocupados");
        }

        this.title = title;
        this.description = description;
        this.mentorName = mentorName;
        this.category = category;
        this.scheduledAt = scheduledAt;
        this.maxCapacity = maxCapacity;
    }

    public void changeStatus(WorkshopStatus newStatus) {

        if (newStatus == null) {
            throw new BusinessRuleException(
                    "El estado del taller es obligatorio");
        }

        this.status = newStatus;
    }

    @Transient
    public boolean canAcceptEnrollments() {

        return status == WorkshopStatus.PROGRAMADO
                && getAvailableSlots() > 0;
    }

    public void occupySlot() {

        if (status != WorkshopStatus.PROGRAMADO) {
            throw new BusinessRuleException(
                    "Solo se permiten inscripciones en talleres programados");
        }

        if (occupiedSlots >= maxCapacity) {
            throw new BusinessRuleException(
                    "El taller no tiene cupos disponibles");
        }

        this.occupiedSlots++;
    }

    public void releaseSlot() {

        if (status != WorkshopStatus.PROGRAMADO) {
            throw new BusinessRuleException(
                    "Solo se pueden cancelar inscripciones en talleres programados");
        }

        if (occupiedSlots <= 0) {
            throw new BusinessRuleException(
                    "El taller no tiene cupos ocupados para liberar");
        }

        this.occupiedSlots--;
    }
}