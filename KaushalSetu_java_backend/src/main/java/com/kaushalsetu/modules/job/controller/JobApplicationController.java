package com.kaushalsetu.modules.job.controller;

import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import com.kaushalsetu.common.enums.ApplicationStatus;
import com.kaushalsetu.modules.job.dto.ApplyJobRequest;
import com.kaushalsetu.modules.job.dto.JobApplicationResponse;
import com.kaushalsetu.modules.job.service.JobApplicationService;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class JobApplicationController {

    private final JobApplicationService jobApplicationService;

    @Autowired
    private JdbcTemplate jdbcTemplate;

    // ✅ FIXED: Single version of my-status using real-time SQL JOIN
    @GetMapping("/my-status")
    public ResponseEntity<?> getMyApplications(Authentication auth) {
        if (auth == null) {
            return ResponseEntity.status(401).body("Error: Unauthorized");
        }
        try {
            String email = auth.getName();
            Long userId = jdbcTemplate.queryForObject("SELECT user_id FROM users WHERE email = ?", Long.class, email);

            String sql = "SELECT a.application_id, j.title, j.location, j.budget, a.applied_at, a.status, " +
                         "a.estimated_budget, a.cover_message, a.expected_start_time, a.expected_completion_time, " +
                         "a.assigned_at, a.started_at, a.completed_at, a.paid_at, a.closed_at " +
                         "FROM job_applications a " +
                         "JOIN jobs j ON a.job_job_id = j.job_id " +
                         "WHERE a.applicant_user_id = ? " +
                         "ORDER BY a.applied_at DESC";

            List<Map<String, Object>> apps = jdbcTemplate.queryForList(sql, userId);
            return ResponseEntity.ok(apps);
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Backend Database Error: " + e.getMessage());
        }
    }

    /** Body is optional — Organization-flow applicants can send nothing. */
    @PostMapping("/apply/{jobId}")
    public ResponseEntity<?> applyToJob(
            @PathVariable Integer jobId,
            @RequestBody(required = false) ApplyJobRequest request,
            Authentication authentication) {
        try {
            String userEmail = authentication.getName();
            jobApplicationService.applyForJob(jobId, request, userEmail);
            return ResponseEntity.ok(Map.of("message", "Application submitted successfully!"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", "Application failed: " + e.getMessage()));
        }
    }

    @PutMapping("/{applicationId}/status")
    public ResponseEntity<?> updateApplicationStatus(
            @PathVariable Integer applicationId,
            @RequestParam ApplicationStatus status,
            Authentication authentication) {
        try {
            if (authentication == null) return ResponseEntity.status(401).body("Unauthorized");
            String username = authentication.getName();
            jobApplicationService.updateApplicationStatus(applicationId, status, username);
            return ResponseEntity.ok(Map.of("message", "Status updated successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", "Update failed: " + e.getMessage()));
        }
    }

    // ───────────────── CLIENT HOUSEHOLD-HIRING ENGAGEMENT (WORKER SIDE) ─────────────────

    /** WORKER: Assigned -> Ongoing */
    @PutMapping("/{applicationId}/start-service")
    public ResponseEntity<JobApplicationResponse> startService(@PathVariable Integer applicationId, Authentication auth) {
        return ResponseEntity.ok(jobApplicationService.startService(applicationId, auth.getName()));
    }

    /** WORKER: Ongoing -> Completed (unlocks "Pay Now" for the client) */
    @PutMapping("/{applicationId}/complete-service")
    public ResponseEntity<JobApplicationResponse> completeService(@PathVariable Integer applicationId, Authentication auth) {
        return ResponseEntity.ok(jobApplicationService.completeService(applicationId, auth.getName()));
    }
}
