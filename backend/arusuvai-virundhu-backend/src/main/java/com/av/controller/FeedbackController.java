package com.av.controller;

import com.av.model.Feedback;
import com.av.repo.FeedbackRepository;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/feedback")
@CrossOrigin
public class FeedbackController {
    private final FeedbackRepository feedbackRepository;

    public FeedbackController(FeedbackRepository feedbackRepository) { this.feedbackRepository = feedbackRepository; }

    @PostMapping
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public Feedback create(@Valid @RequestBody Feedback feedback, Authentication authentication) {
        if (authentication != null) {
            feedback.setCreatedByEmail(authentication.getName());
        }
        return feedbackRepository.save(feedback);
    }

    @GetMapping
    @PreAuthorize("hasRole('USER') or hasRole('ADMIN')")
    public List<Feedback> list() {
        return feedbackRepository.findAll();
    }
}


