package com.jitesh.portfolio.dto;

import com.jitesh.portfolio.entity.BlogPost;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.List;

public record BlogPostRequest(
        @Size(max = 160) String slug,
        @NotBlank @Size(max = 220) String title,
        @NotBlank @Size(max = 1200) String excerpt,
        @NotBlank String content,
        @NotNull BlogPost.BlogCategory category,
        List<String> tags,
        @Min(1) int readingTimeMinutes,
        boolean published,
        @Size(max = 500) String coverImageUrl
) {}
