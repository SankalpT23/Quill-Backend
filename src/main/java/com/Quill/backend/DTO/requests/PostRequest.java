package com.Quill.backend.DTO.requests;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class PostRequest {
    @NotBlank(message = "Title cannot be empty")
    @Size(min = 3, max = 100)
    private String title;
    @NotBlank(message = "Content cannot be empty")
    private String content;
    private String imageUrl;

    @NotEmpty
    @Size(min = 1, message = "At least one tag required")
    private List<String> tags;
}
