package com.Campusland.campusTech_hub.entity;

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
                    "La capacidad máxima debe ser mayor que cero"
            );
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
}
