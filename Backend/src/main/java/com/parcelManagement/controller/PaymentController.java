package com.parcelManagement.controller;

import com.parcelManagement.bean.PaymentRequest;
import com.parcelManagement.bean.PaymentResponse;
import com.parcelManagement.service.PaymentService;
import jakarta.validation.Valid;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
@CrossOrigin(origins = "http://localhost:4200") 

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    private final PaymentService paymentService;
    public PaymentController(PaymentService s){ this.paymentService = s; }

    @PostMapping
    public ResponseEntity<PaymentResponse> pay(@Valid @RequestBody PaymentRequest request){
        PaymentResponse resp = paymentService.pay(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(resp);
    }

    @GetMapping("/{paymentId}")
    public PaymentResponse get(@PathVariable String paymentId){
        return paymentService.get(paymentId);
    }

    @GetMapping("/{paymentId}/receipt")
    public ResponseEntity<byte[]> receipt(@PathVariable String paymentId){
        byte[] pdf = paymentService.receiptPdf(paymentId);
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_PDF);
        headers.setContentDisposition(ContentDisposition.attachment()
            .filename("receipt-"+paymentId+".pdf").build());
        return new ResponseEntity<>(pdf, headers, HttpStatus.OK);
    }
}