package net.InstitutionManagement.repository;

import net.InstitutionManagement.model.FeePayment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface FeePaymentRepository extends JpaRepository<FeePayment, Long> {

    List<FeePayment> findByUserName(String userName);
    List<FeePayment> findByCourseName(String courseName);
    List<FeePayment> findByPaymentStatus(String paymentStatus);
    List<FeePayment> findByUserNameAndCourseName(String userName, String courseName);
    List<FeePayment> findByPaymentDate(LocalDate paymentDate); // Assuming paymentDate is stored as a String

    // WITHOUT DATE
    @Query("SELECT f FROM FeePayment f WHERE " +
            "LOWER(f.userName) LIKE LOWER(CONCAT('%', :name, '%')) AND " +
            "LOWER(f.transactionId) LIKE LOWER(CONCAT('%', :transactionId, '%')) AND " +
            "LOWER(f.paymentMode) LIKE LOWER(CONCAT('%', :mode, '%')) AND " +
            "LOWER(f.courseName) LIKE LOWER(CONCAT('%', :course, '%'))")
    List<FeePayment> searchWithoutDate(
            String name,
            String transactionId,
            String mode,
            String course
    );

    // WITH DATE
    @Query("SELECT f FROM FeePayment f WHERE " +
            "LOWER(f.userName) LIKE LOWER(CONCAT('%', :name, '%')) AND " +
            "LOWER(f.transactionId) LIKE LOWER(CONCAT('%', :transactionId, '%')) AND " +
            "LOWER(f.paymentMode) LIKE LOWER(CONCAT('%', :mode, '%')) AND " +
            "LOWER(f.courseName) LIKE LOWER(CONCAT('%', :course, '%')) AND " +
            "f.paymentDate = :date")
    List<FeePayment> searchWithDate(
            String name,
            String transactionId,
            String mode,
            String course,
            LocalDate date
    );


}
