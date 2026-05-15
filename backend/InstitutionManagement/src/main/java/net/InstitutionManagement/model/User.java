package net.InstitutionManagement.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name="users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name="user_id")
    private Long id;

    @Column(name="fullname")
    private String fullname;

    @Column(name="email_id")
    private String email;

    @Column(name="phone")
    private String phone;

    @Column(name="courseEnrolled")
    private String courseEnrolled;

    @Column(name="registrationDate")
    private String registrationDate;

    // New fields
    @Column(name="marks")
    private Double marks;

    @Column(name="university")
    private String university;

    @Column(name="passing_date")
    private LocalDate passingDate;

    @Column(name="gap")
    private Integer gap;

    @Column(name = "status")
    private String status; // Values: "Pending", "Accepted", "Rejected"

}
