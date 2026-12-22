package com.zenve.fashion.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "homepage_section_products")
@Getter
@Setter
@NoArgsConstructor
public class HomepageSectionProduct {

    @Id
    private Long id;

    private Long sectionId;
    private String productId;
    private Integer displayOrder;
}
