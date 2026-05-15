package net.InstitutionManagement.repository;

import net.InstitutionManagement.model.Course;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.List;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface CourseRepository extends JpaRepository<Course, Long> {

    List<Course> findByStream(String stream);

    // Find by stream and duration
    List<Course> findByStreamAndDuration(String stream, String duration);

    //find by less tha amount of fees given
    List<Course> findByFeesLessThan(Double fees);

    @Query("SELECT c FROM Course c WHERE " +
            "LOWER(c.course_name) LIKE LOWER(CONCAT('%', :name, '%')) AND " +
            "LOWER(c.stream) LIKE LOWER(CONCAT('%', :stream, '%'))")
    List<Course> searchCourses(
            @Param("name") String name,
            @Param("stream") String stream
    );

    }
