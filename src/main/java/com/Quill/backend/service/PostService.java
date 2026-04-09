package com.Quill.backend.service;

import com.Quill.backend.DTO.requests.PostRequest;
import com.Quill.backend.DTO.responses.PostResponse;
import com.Quill.backend.Model.Post;
import com.Quill.backend.Model.Tag;
import com.Quill.backend.Model.User;
import com.Quill.backend.exception.PostNotFoundException;
import com.Quill.backend.exception.UserNotFoundException;
import com.Quill.backend.repository.PostRepository;
import com.Quill.backend.repository.TagRepository;
import com.Quill.backend.repository.UserRepository;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class PostService {

    @Autowired
    private PostRepository postRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TagRepository tagRepository;

    public PostResponse createPost(PostRequest postRequest) {
        //Checking if we have the Owner
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User currentUser = userRepository.findByEmail(email); // Finding The Owner in User Repository
        if (currentUser == null) {
            throw new UserNotFoundException("User not found");
        }
        Post post = new Post(); //Creating a new Post
        post.setTitle(postRequest.getTitle());
        post.setContent(postRequest.getContent());
        post.setCreatedAt(LocalDateTime.now());
        post.setUpdatedAt(LocalDateTime.now());
        post.setImageUrl(postRequest.getImageUrl());
        post.setUser(currentUser);

        List<Tag>  tags = new ArrayList<>();
        for (String tagName : postRequest.getTags()) { // For Each tag we are getting from Request
            Tag tag = tagRepository.findByName(tagName).orElseGet(() -> { //Is The tag Exist In Db then use that only otherwise,
                Tag newtag = new Tag(); // Create new Tag
                newtag.setName(tagName); // Set Values
                newtag.setPosts(new ArrayList<>());
                return tagRepository.save(newtag); // Save The tag In DB
            });
            tags.add(tag); // Add tags to the New List
        }
        post.setTags(tags); // Use The tags for Setting
        Post save = postRepository.save(post);

        return PostResponse.builder()
                .id(save.getId())
                .title(save.getTitle())
                .content(save.getContent())
                .createdAt(save.getCreatedAt())
                .imageUrl(save.getImageUrl())
                .updatedAt(save.getUpdatedAt())
                .userName(save.getUser().getUsername())
                .userEmail(save.getUser().getEmail())
                .tags(save.getTags())
                .build();
    }


    public PostResponse updatePost(Long id,PostRequest postRequest) {
        Post post = postRepository.findById(id).orElseThrow(() -> new PostNotFoundException("Post not found"));

        String name = SecurityContextHolder.getContext().getAuthentication().getName();
        if (!post.getUser().getEmail().equals(name)) { //Check If Post User == Current User
            throw new RuntimeException("Forbidden");
        }

        post.setTitle(postRequest.getTitle());
        post.setContent(postRequest.getContent());
        post.setUpdatedAt(LocalDateTime.now());
        post.setImageUrl(postRequest.getImageUrl());
        List<Tag>  tags = new ArrayList<>();
        for (String tagName : postRequest.getTags()) { // For Each tag we are getting from Request
            Tag tag = tagRepository.findByName(tagName).orElseGet(() -> { //Is The tag Exist In Db then use that only otherwise,
                Tag newtag = new Tag(); // Create new Tag
                newtag.setName(tagName); // Set Values
                newtag.setPosts(new ArrayList<>());
                return tagRepository.save(newtag); // Save The tag In DB
            });
            tags.add(tag); // Add tags to the New List
        }
        post.setTags(tags); // Use The tags for Setting

        Post save = postRepository.save(post);

        return PostResponse.builder()
                .id(save.getId())
                .title(save.getTitle())
                .content(save.getContent())
                .createdAt(save.getCreatedAt())
                .imageUrl(save.getImageUrl())
                .updatedAt(save.getUpdatedAt())
                .userName(save.getUser().getUsername())
                .userEmail(save.getUser().getEmail())
                .tags(save.getTags())
                .build();
    }

    public void deletePost(Long id) {
        Post post = postRepository.findById(id).orElseThrow(() -> new PostNotFoundException("Post not found"));
        String name = SecurityContextHolder.getContext().getAuthentication().getName();
        if (!post.getUser().getEmail().equals(name)) {
            throw new RuntimeException("Forbidden");
        }
        postRepository.delete(post);
    }


    public Page<PostResponse> findAllPosts(int page,int size, String sortBy) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(sortBy).descending());
        Page<Post> posts = postRepository.findAll(pageable);
        return posts.map(post -> PostResponse.builder()
                .id(post.getId())
                .title(post.getTitle())
                .content(post.getContent())
                .imageUrl(post.getImageUrl())
                .createdAt(post.getCreatedAt())
                .updatedAt(post.getUpdatedAt())
                .userName(post.getUser().getUsername())
                .userEmail(post.getUser().getEmail())
                .tags(post.getTags())
                .build());
    }

    public PostResponse findPostById(Long id) {
        Post post = postRepository.findById(id).orElseThrow(() -> new PostNotFoundException("Post not found"));
        return PostResponse.builder()
                .id(post.getId())
                .title(post.getTitle())
                .content(post.getContent())
                .createdAt(post.getCreatedAt())
                .imageUrl(post.getImageUrl())
                .updatedAt(post.getUpdatedAt())
                .userName(post.getUser().getUsername())
                .userEmail(post.getUser().getEmail())
                .tags(post.getTags())
                .build();
    }

    public List<PostResponse> getPostsByTag(String tagName) {
        List<Post> list = postRepository.findByTagsName(tagName);
        List<PostResponse> postResponses = new ArrayList<>();
        for (Post post : list) {
            PostResponse postResponse = PostResponse.builder()
                    .id(post.getId())
                    .title(post.getTitle())
                    .content(post.getContent())
                    .imageUrl(post.getImageUrl())
                    .createdAt(post.getCreatedAt())
                    .updatedAt(post.getUpdatedAt())
                    .userName(post.getUser().getUsername())
                    .userEmail(post.getUser().getEmail())
                    .tags(post.getTags())
                    .build();
            postResponses.add(postResponse);
        }
        return postResponses;
    }
}

