package com.zenve.fashion.entity;





import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

import com.zenve.fashion.enums.UserStatus;
import com.zenve.fashion.enums.UserRole;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long userId;

    @Column(nullable = false, length = 150)
    private String fullName;

    @Column(length = 15)
    private String phone;

    @Column(nullable = false, unique = true, length = 150)
    private String email;

    private String profileImage;

    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private UserRole role;

    @Enumerated(EnumType.STRING)
    private UserStatus status;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PrePersist
    public void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = createdAt;
        if (status == null) {
            status = UserStatus.INACTIVE;
        }
        if (role == null) {
            role = UserRole.USER;
        }
    }

    @PreUpdate
    public void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
