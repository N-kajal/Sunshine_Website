package net.InstitutionManagement.repository;

import net.InstitutionManagement.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    List<Employee> findByDepartment(String department);

    // Find by gender
    List<Employee> findByGender(String gender);

    // Find by join year
    @Query("SELECT e FROM Employee e WHERE YEAR(e.join_date) = :year")
    List<Employee> findByJoinYear(@Param("year") int year);

    // Find by salary greater than
    List<Employee> findBySalaryGreaterThan(Double salary);

    // Combined filters (example)
    List<Employee> findByDepartmentAndGender(String department, String gender);
    // all crud database methods

    @Query("SELECT e FROM Employee e WHERE " +
            "LOWER(e.fullName) LIKE LOWER(CONCAT('%', :name, '%')) AND " +
            "LOWER(e.department) LIKE LOWER(CONCAT('%', :department, '%'))")
    List<Employee> searchEmployees(String name, String department);
}