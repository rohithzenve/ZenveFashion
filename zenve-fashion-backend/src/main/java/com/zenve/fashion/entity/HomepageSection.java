package com.zenve.fashion.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "homepage_sections")
@Getter
@Setter
@NoArgsConstructor
public class HomepageSection {

    @Id
    private Long sectionId;

    private String sectionName;
    private String sectionType;
    private String title;
    private Integer displayOrder;

    @Column(name = "is_active")
    private Boolean active;
}
