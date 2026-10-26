package com.parcelManagement.controller;

import com.parcelManagement.bean.OfficerFeedbackResponse;
import com.parcelManagement.service.OfficerFeedbackService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/officer/feedback")
@CrossOrigin
public class OfficerFeedbackController {

    private final OfficerFeedbackService feedbackService;

    public OfficerFeedbackController(OfficerFeedbackService feedbackService) {
        this.feedbackService = feedbackService;
    }

    // Officer gets all feedback
    @GetMapping("/all")
    public List<OfficerFeedbackResponse> getAllFeedback() {
        return feedbackService.getAllFeedback();
    }
}
