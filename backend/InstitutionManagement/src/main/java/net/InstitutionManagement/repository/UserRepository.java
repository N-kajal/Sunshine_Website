package net.InstitutionManagement.repository;

import net.InstitutionManagement.model.User;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    List<User> findByCourseEnrolled(String courseEnrolled);
    List<User> findByFullnameContainingIgnoreCase(String name);
    List<User> findByRegistrationDate(String registrationDate);
    Optional<User> findByPhone(String phone);
    Optional<User> findByEmail(String email);







}
