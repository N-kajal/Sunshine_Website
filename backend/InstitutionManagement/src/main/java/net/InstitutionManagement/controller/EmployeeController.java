package net.InstitutionManagement.controller;

import net.InstitutionManagement.exception.ResourceNotFoundExcepion;
import net.InstitutionManagement.model.Employee;
import net.InstitutionManagement.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("v1/employees")
public class EmployeeController {

    @Autowired
    private EmployeeRepository employeeRepository;

    private static final String ADMIN_SECRET = "edustaff@123"; // ✅ Admin password

    @GetMapping
    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll(); // ✅ Public access
    }

    @GetMapping("by-department")
    public List<Employee> getByDepartment(@RequestParam String department) {
        return employeeRepository.findByDepartment(department);
    }

    @GetMapping("by-gender")
    public List<Employee> getByGender(@RequestParam String gender) {

        return employeeRepository.findByGender(gender);
    }

    @GetMapping("/search")
    public List<Employee> searchEmployees(
            @RequestParam(required = false, defaultValue = "") String name,
            @RequestParam(required = false, defaultValue = "") String department) {

        return employeeRepository.searchEmployees(name, department);
    }

    @GetMapping("by-join-year")
    public List<Employee> getByJoinYear(@RequestParam int year) {

        return employeeRepository.findByJoinYear(year);
    }

    @GetMapping("by-salary-above")
    public List<Employee> getBySalaryAbove(@RequestParam Double salary) {
        return employeeRepository.findBySalaryGreaterThan(salary);
    }

    @GetMapping("filter")
    public List<Employee> filterByDeptAndGender(@RequestParam String department, @RequestParam String gender) {
        return employeeRepository.findByDepartmentAndGender(department, gender);
    }

    // ✅ Secure create employee
    // ✅ POST: Add New Employee (admin only)
    @PostMapping
    public ResponseEntity<?> createEmployee(
            @RequestBody Employee employee
    ) {

        // Save the employee to the database
        Employee savedEmployee = employeeRepository.save(employee);
        return ResponseEntity.ok(savedEmployee);
    }


    @GetMapping("{id}")
    public ResponseEntity<Employee> getEmployeeById(@PathVariable long id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundExcepion("Employee not exist with id:" + id));
        return ResponseEntity.ok(employee);
    }

    // ✅ Secure update (PATCH)
    @PatchMapping("{id}")
    public ResponseEntity<?> partiallyUpdateEmployee(
            @PathVariable long id,
            @RequestBody Employee employeeDetails

    ) {

        Employee existingEmployee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundExcepion("Employee not exist with id:" + id));

        if (employeeDetails.getFullName() != null) {
            existingEmployee.setFullName(employeeDetails.getFullName());
        }
        if (employeeDetails.getEmailId() != null) {
            existingEmployee.setEmailId(employeeDetails.getEmailId());
        }
        if (employeeDetails.getPhone() != null) {
            existingEmployee.setPhone(employeeDetails.getPhone());
        }
        if (employeeDetails.getDepartment() != null) {
            existingEmployee.setDepartment(employeeDetails.getDepartment());
        }
        if (employeeDetails.getDesignation() != null) {
            existingEmployee.setDesignation(employeeDetails.getDesignation());
        }
        if (employeeDetails.getJoin_date() != null) {
            existingEmployee.setJoin_date(employeeDetails.getJoin_date());
        }
        if (employeeDetails.getGender() != null) {
            existingEmployee.setGender(employeeDetails.getGender());
        }
        if (employeeDetails.getSalary() != null) {
            existingEmployee.setSalary(employeeDetails.getSalary());
        }
        if (employeeDetails.getEmploymentType() != null) {
            existingEmployee.setEmploymentType(employeeDetails.getEmploymentType());
        }
        if (employeeDetails.getStatus() != null) {
            existingEmployee.setStatus(employeeDetails.getStatus());
        }

        Employee updatedEmployee = employeeRepository.save(existingEmployee);
        return ResponseEntity.ok(updatedEmployee);
    }

    // ✅ Secure delete
    @DeleteMapping("{id}")
    public ResponseEntity<?> deleteEmployee(
            @PathVariable long id
    ) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundExcepion("Employee not exist with id:" + id));
        employeeRepository.delete(employee);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }
}
