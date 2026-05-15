    package net.InstitutionManagement.controller;

    import net.InstitutionManagement.exception.ResourceNotFoundExcepion;
    import net.InstitutionManagement.model.Course;
    import net.InstitutionManagement.repository.CourseRepository;
    import org.springframework.beans.factory.annotation.Autowired;
    import org.springframework.http.*;
    import org.springframework.web.bind.annotation.*;

    import java.util.List;

    @CrossOrigin(origins = "http://localhost:3000")
    @RestController
    @RequestMapping("v1/courses")
    public class CourseController {

        @Autowired
        private CourseRepository courseRepository;


        @GetMapping("/search")
        public List<Course> searchCourses(
                @RequestParam(required = false, defaultValue = "") String name,
                @RequestParam(required = false, defaultValue = "") String stream) {

            return courseRepository.searchCourses(name, stream);
        }


        @GetMapping
        public List<Course> getAllCourses() {
            return courseRepository.findAll();
        }

        @GetMapping("{course_id}")
        public ResponseEntity<Course> getCourseById(@PathVariable long course_id) {
            Course course = courseRepository.findById(course_id)
                    .orElseThrow(() -> new ResourceNotFoundExcepion("Course not exist with id: " + course_id));
            return ResponseEntity.ok(course);
        }

        @GetMapping("by-stream")
        public List<Course> getCoursesByStream(@RequestParam String stream) {
            return courseRepository.findByStream(stream);
        }

        @GetMapping("filter-by-stream-and-duration")
        public List<Course> getCoursesByStreamAndDuration(@RequestParam String stream, @RequestParam String duration) {
            return courseRepository.findByStreamAndDuration(stream, duration);
        }


        @PostMapping
        public ResponseEntity<?> createCourse(
                @RequestBody Course course) {


            Course savedCourse = courseRepository.save(course);
            return ResponseEntity.ok(savedCourse);
        }


        @PatchMapping("{id}")
        public ResponseEntity<?> partiallyUpdateCourse(
                @PathVariable Long id,
                @RequestBody Course courseDetails) {

            Course existingCourse = courseRepository.findById(id)
                    .orElseThrow(() -> new ResourceNotFoundExcepion("Course not found with id: " + id));

            if (courseDetails.getCourse_name() != null) {
                existingCourse.setCourse_name(courseDetails.getCourse_name());
            }
            if (courseDetails.getDuration() != null) {
                existingCourse.setDuration(courseDetails.getDuration());
            }
            if (courseDetails.getFees() != null) {
                existingCourse.setFees(courseDetails.getFees());
            }
            if (courseDetails.getDescription() != null) {
                existingCourse.setDescription(courseDetails.getDescription());
            }
            if (courseDetails.getStream() != null) {
                existingCourse.setStream(courseDetails.getStream());
            }

            Course updatedCourse = courseRepository.save(existingCourse);
            return ResponseEntity.ok(updatedCourse);
        }

        @DeleteMapping("{course_id}")
        public ResponseEntity<?> deleteCourse(@PathVariable long course_id) {

            Course course = courseRepository.findById(course_id)
                    .orElseThrow(() -> new ResourceNotFoundExcepion("Course not exist with id: " + course_id));

            courseRepository.delete(course);

            return ResponseEntity.ok("Deleted successfully");
        }
    }


