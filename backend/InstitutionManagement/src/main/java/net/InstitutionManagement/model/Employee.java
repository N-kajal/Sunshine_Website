package net.InstitutionManagement.model;

import lombok.*;

import jakarta.persistence.*;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "employees")
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    @Column(name = "full_name")
    private String fullName;

    @Column(name = "gender")
    private String gender;

    @Column(name = "salary")
    private Double salary;

    @Column(name = "status")
    private String status;

    @Column(name = "email_id")
    private String emailId;

    @Column(name="phone")
    private String phone;

    @Column(name="department")
    private String department;

    @Column(name="designation")
    private String designation;

    @Column(name="join_date")
    private LocalDate join_date;

    @Column(name = "employment_type")
    private String employmentType;

}