package com.Campusland.campusTech_hub.entity;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "workshop_ratings")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class WorkshopRating {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Integer score;

    @Column(length = 200)
    private String comment;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "workshop_id", nullable = false)
    private Workshop workshop;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    public WorkshopRating(Integer score, String comment, Workshop workshop, User user) {
        this.score = score;
        this.comment = comment;
        this.workshop = workshop;
        this.user = user;
    }
}
