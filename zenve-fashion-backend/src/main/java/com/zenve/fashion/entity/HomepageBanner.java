package com.zenve.fashion.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "homepage_banners")
@Getter
@Setter
@NoArgsConstructor
public class HomepageBanner {

    @Id
    private Long bannerId;

    private String title;
    private String subtitle;
    private String imageUrl;
    private String redirectUrl;
    private Integer displayOrder;
    private LocalDateTime startDate;
    private LocalDateTime endDate;

    @Column(name = "is_active")
    private Boolean active;
}
