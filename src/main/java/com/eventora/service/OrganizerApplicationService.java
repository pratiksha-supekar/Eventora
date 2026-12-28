package com.eventora.service;

import com.eventora.dto.OrganizerApplicationRequest;
import com.eventora.dto.OrganizerApplicationResponse;

import java.util.List;

public interface OrganizerApplicationService {

    OrganizerApplicationResponse apply(
            String email,
            OrganizerApplicationRequest request);

    List<OrganizerApplicationResponse> getMyApplications(
            String email);

    List<OrganizerApplicationResponse> getPendingApplications();

    OrganizerApplicationResponse reviewApplication(
            Long applicationId,
            boolean approved,
            String adminRemarks);
}