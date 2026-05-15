package net.InstitutionManagement.controller;

import net.InstitutionManagement.exception.ResourceNotFoundExcepion;
import net.InstitutionManagement.model.User;
import net.InstitutionManagement.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("v1/users")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // 🔥 Registration with status = "Pending"
    @PostMapping
    public User createUser(@RequestBody User user) {
        user.setStatus("Pending");
        return userRepository.save(user);
    }

    @GetMapping("{user_id}")
    public ResponseEntity<User> getUserId(@PathVariable long user_id) {
        User user = userRepository.findById(user_id)
                .orElseThrow(() -> new ResourceNotFoundExcepion("User not found with id :" + user_id));
        return ResponseEntity.ok(user);
    }

    @GetMapping("by-course/{course}")
    public ResponseEntity<List<User>> getUsersByCourse(@PathVariable String course) {
        List<User> users = userRepository.findByCourseEnrolled(course);
        if (users.isEmpty()) {
            throw new ResourceNotFoundExcepion("No users found enrolled in course: " + course);
        }
        return ResponseEntity.ok(users);
    }

    @GetMapping("search/{name}")
    public List<User> searchUsersByName(@PathVariable String name) {
        return userRepository.findByFullnameContainingIgnoreCase(name);
    }

    @GetMapping("registered-on/{date}")
    public List<User> getUsersByRegistrationDate(@PathVariable String date) {
        return userRepository.findByRegistrationDate(date);
    }

    @GetMapping("count")
    public long countAllUsers() {
        return userRepository.count();
    }

    @GetMapping("sort-by-date")
    public List<User> getUsersSortedByRegistrationDate() {
        return userRepository.findAll(Sort.by(Sort.Direction.DESC, "registrationDate"));
    }

    @GetMapping("by-email/{email}")
    public ResponseEntity<User> getUserByEmail(@PathVariable String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundExcepion("User not found with email: " + email));
        return ResponseEntity.ok(user);
    }

    @GetMapping("/by-phone/{phone}")
    public ResponseEntity<User> getUserByPhone(@PathVariable String phone) {
        User user = userRepository.findByPhone(phone)
                .orElseThrow(() -> new ResourceNotFoundExcepion("User not found with phone number: " + phone));
        return ResponseEntity.ok(user);
    }

    
    @PatchMapping("{id}")
    public ResponseEntity<User> partiallyUpdateUser(@PathVariable Long id, @RequestBody User userDetails) {
        User existingUser = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundExcepion("User not found with id: " + id));

        if (userDetails.getFullname() != null) {
            existingUser.setFullname(userDetails.getFullname());
        }
        if (userDetails.getEmail() != null) {
            existingUser.setEmail(userDetails.getEmail());
        }
        if (userDetails.getPhone() != null) {
            existingUser.setPhone(userDetails.getPhone());
        }
        if (userDetails.getCourseEnrolled() != null) {
            existingUser.setCourseEnrolled(userDetails.getCourseEnrolled());
        }
        if (userDetails.getRegistrationDate() != null) {
            existingUser.setRegistrationDate(userDetails.getRegistrationDate());
        }

        User updatedUser = userRepository.save(existingUser);
        return ResponseEntity.ok(updatedUser);
    }


    @PatchMapping("/{id}/approve")
    public ResponseEntity<User> approveUser(@PathVariable Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundExcepion("User not found"));
        user.setStatus("Accepted");

        userRepository.save(user);
        return ResponseEntity.ok(user);
    }


    @PatchMapping("/{id}/reject")
    public ResponseEntity<Void> rejectUser(@PathVariable Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundExcepion("User not found"));

        // TODO: Send email/SMS for rejection

        userRepository.delete(user);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("{user_id}")
    public ResponseEntity<HttpStatus> deleteUser(@PathVariable long user_id) {
        User user = userRepository.findById(user_id)
                .orElseThrow(() -> new ResourceNotFoundExcepion("User doesn't exist with id " + user_id));
        userRepository.delete(user);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
