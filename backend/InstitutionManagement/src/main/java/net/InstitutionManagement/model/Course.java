package net.InstitutionManagement.model;

import jakarta.persistence.*;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "courses")
public class Course {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "course_id")
    private Long course_id;

    @Column(name = "course_name")
    private String course_name;

    @Column(name = "duration")
    private String duration;

    @Column(name = "fees")
    private Double fees;

    @Column(name = "description")
    private String description;

    @Column(name="stream")
    private String stream;

}
