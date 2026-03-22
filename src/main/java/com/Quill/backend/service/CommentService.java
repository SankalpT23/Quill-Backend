package com.Quill.backend.service;

import com.Quill.backend.DTO.requests.CommentRequest;
import com.Quill.backend.DTO.responses.CommentResponse;
import com.Quill.backend.Model.Comment;
import com.Quill.backend.Model.Post;
import com.Quill.backend.Model.User;
import com.Quill.backend.exception.PostNotFoundException;
import com.Quill.backend.exception.UserNotFoundException;
import com.Quill.backend.repository.CommentRepository;
import com.Quill.backend.repository.PostRepository;
import com.Quill.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class CommentService {

    @Autowired
    private CommentRepository commentRepository;

    @Autowired
    private PostRepository postRepository;

    @Autowired
    private UserRepository userRepository;

    public CommentResponse createComment(Long postId, CommentRequest commentRequest) {
        Post post = postRepository.findById(postId).orElseThrow(() -> new PostNotFoundException("post not found"));
        String email = SecurityContextHolder.getContext().getAuthentication().getName();

        User user = userRepository.findByEmail(email);
        if (user == null) {
            throw new UserNotFoundException("user not found");
        }

        Comment comment = new Comment();
        comment.setPost(post);
        comment.setUser(user);
        comment.setCreatedAt(LocalDateTime.now());
        comment.setContent(commentRequest.getContent());

        Comment save = commentRepository.save(comment);
        return CommentResponse.builder()
                .createdAt(save.getCreatedAt())
                .content(save.getContent())
                .id(save.getId().toString())
                .username(save.getUser().getUsername())
                .build();
    }

    public List<CommentResponse> getCommentsByPost(Long postId) {
        Post post = postRepository.findById(postId).orElseThrow(() -> new PostNotFoundException("post not found"));
        List<Comment> list = commentRepository.findByPost(post);
        List<CommentResponse> commentResponses = new ArrayList<>();
        for (Comment comment : list) {
            CommentResponse response = CommentResponse.builder()
                    .createdAt(comment.getCreatedAt())
                    .content(comment.getContent())
                    .id(comment.getId().toString())
                    .username(comment.getUser().getUsername())
                    .build();
            commentResponses.add(response);
        }
        return commentResponses;
    }
}
