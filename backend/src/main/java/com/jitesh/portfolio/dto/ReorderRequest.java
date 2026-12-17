package com.jitesh.portfolio.dto;

import jakarta.validation.constraints.NotEmpty;
import java.util.List;

public record ReorderRequest(
        @NotEmpty(message = "Ordered IDs cannot be empty") List<Long> orderedIds
) {}
