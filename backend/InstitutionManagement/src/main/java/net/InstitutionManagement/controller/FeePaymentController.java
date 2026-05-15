package net.InstitutionManagement.controller;


import net.InstitutionManagement.exception.ResourceNotFoundExcepion;
import net.InstitutionManagement.model.FeePayment;
import net.InstitutionManagement.repository.FeePaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@CrossOrigin("http://localhost:3000")
@RestController
@RequestMapping("v1/fees")
public class FeePaymentController {

    @Autowired
    private FeePaymentRepository feePaymentRepository;

    @GetMapping
    public List<FeePayment> getAllFees() {
        return feePaymentRepository.findAll();
    }

    @GetMapping("by-username")
    public List<FeePayment> getByUserName(@RequestParam String userName) {
        return feePaymentRepository.findByUserName(userName);
    }
    @GetMapping("by-course")
    public List<FeePayment> getByCourseName(@RequestParam String courseName) {
        return feePaymentRepository.findByCourseName(courseName);
    }
    @GetMapping("/by-status")
    public List<FeePayment> getByPaymentStatus(@RequestParam String paymentStatus) {
        return feePaymentRepository.findByPaymentStatus(paymentStatus);
    }
    @GetMapping("/filter-user-course")
    public List<FeePayment> filterByUserAndCourse(@RequestParam String userName, @RequestParam String courseName) {
        return feePaymentRepository.findByUserNameAndCourseName(userName, courseName);
    }
    @GetMapping("/by-date")
    public List<FeePayment> getByPaymentDate(@RequestParam LocalDate paymentDate) {
        return feePaymentRepository.findByPaymentDate(paymentDate);
    }
    @PostMapping
    public FeePayment createFeePayment(@RequestBody FeePayment fee) {
        return feePaymentRepository.save(fee);
    }

    @GetMapping("/{id}")
    public ResponseEntity<FeePayment> getFeeById(@PathVariable Long id) {
        FeePayment fee = feePaymentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundExcepion("Fee not found with id: " + id));
        return ResponseEntity.ok(fee);
    }

    @GetMapping("/search")
    public List<FeePayment> searchPayments(
            @RequestParam(defaultValue = "") String name,
            @RequestParam(defaultValue = "") String transactionId,
            @RequestParam(defaultValue = "") String mode,
            @RequestParam(defaultValue = "") String course,
            @RequestParam(required = false) LocalDate date
    ) {

        if (date == null) {
            return feePaymentRepository.searchWithoutDate(name, transactionId, mode, course);
        } else {
            return feePaymentRepository.searchWithDate(name, transactionId, mode, course, date);
        }
    }



//    @PutMapping("/{id}")
//    public ResponseEntity<FeePayment> updateFee(@PathVariable Long id, @RequestBody FeePayment details) {
//        FeePayment fee = feePaymentRepository.findById(id)
//                .orElseThrow(() -> new ResourceNotFoundExcepion("Fee not found with id: " + id));
//
//        fee.setUserName(details.getUserName());
//        fee.setCourseName(details.getCourseName());
//        fee.setAmountPaid(details.getAmountPaid());
//        fee.setPaymentDate(details.getPaymentDate());
//        fee.setPaymentStatus(details.getPaymentStatus());
//
//        return ResponseEntity.ok(feePaymentRepository.save(fee));
//    }

    @PatchMapping("/{id}")
    public ResponseEntity<FeePayment> updateFee(@PathVariable Long id, @RequestBody FeePayment updatedFee) {
        Optional<FeePayment> optionalFee = feePaymentRepository.findById(id);
        if (optionalFee.isPresent()) {
            FeePayment fee = optionalFee.get();

            if (updatedFee.getCourseName() != null)
                fee.setCourseName(updatedFee.getCourseName());
            if (updatedFee.getAmountPaid() != null)
                fee.setAmountPaid(updatedFee.getAmountPaid());
            if (updatedFee.getPaymentStatus() != null)
                fee.setPaymentStatus(updatedFee.getPaymentStatus());
            if (updatedFee.getPaymentMode() != null)
                fee.setPaymentMode(updatedFee.getPaymentMode());
            if (updatedFee.getTransactionId() != null)
                fee.setTransactionId(updatedFee.getTransactionId());

            feePaymentRepository.save(fee);
            return ResponseEntity.ok(fee);
        } else {
            return ResponseEntity.notFound().build();
        }
    }




    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteFee(@PathVariable Long id) {
        FeePayment fee = feePaymentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundExcepion("Fee not found with id: " + id));
        feePaymentRepository.delete(fee);
        return ResponseEntity.ok("Fee record deleted successfully");
    }
}
