package com.kaushalsetu.modules.kyc.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class WorkerDocumentDto {

    private Integer kycId;
    private String documentType;   // e.g. "AADHAR", "PAN"
    private String documentNumber;
    private String status;         // NOT_SUBMITTED / PENDING / APPROVED / REJECTED
    private String verifiedBy;
    private LocalDateTime verifiedAt;
}
