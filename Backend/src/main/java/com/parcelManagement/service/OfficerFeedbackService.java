package com.parcelManagement.service;

import com.parcelManagement.bean.OfficerFeedbackResponse;
import com.parcelManagement.repository.Customer_FeedbackRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class OfficerFeedbackService {

    private final Customer_FeedbackRepository feedbackRepo;

    public OfficerFeedbackService(Customer_FeedbackRepository feedbackRepo) {
        this.feedbackRepo = feedbackRepo;
    }

    public List<OfficerFeedbackResponse> getAllFeedback() {

        // Map entity → response DTO
        return feedbackRepo.findAll()
                .stream()
                .map(f -> new OfficerFeedbackResponse(
                        f.getBookingId(),
                        f.getFeedbackDesc(),
                        f.getRating(),
                        f.getCreatedAt()
                ))
                .collect(Collectors.toList());
    }
}
