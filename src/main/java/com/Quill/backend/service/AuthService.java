package com.Quill.backend.service;

import com.Quill.backend.DTO.requests.LoginRequest;
import com.Quill.backend.DTO.requests.RegisterRequest;
import com.Quill.backend.DTO.responses.LoginResponse;
import com.Quill.backend.Model.User;
import com.Quill.backend.exception.UserNotFoundException;
import com.Quill.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class AuthService {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtService jwtService;

    public String register(RegisterRequest registerRequest) {
        User user = userRepository.findByEmail(registerRequest.getEmail());
        if (user != null) {
            throw new RuntimeException("User already exists");
        }

        User newUser = new User();
        newUser.setUsername(registerRequest.getUsername());
        newUser.setEmail(registerRequest.getEmail());
        newUser.setPassword(passwordEncoder.encode(registerRequest.getPassword()));
        newUser.setCreatedAt(LocalDateTime.now());

        userRepository.save(newUser);

        return "User registered successfully";
    }


    public LoginResponse login(LoginRequest loginRequest) {
        User user = userRepository.findByEmail(loginRequest.getEmail());
        if (user == null) {
            throw new UserNotFoundException("User not found");
        }

        if (!passwordEncoder.matches(loginRequest.getPassword(), user.getPassword())) {
            throw new RuntimeException("Wrong password");
        }

        String token = jwtService.generateToken(loginRequest.getEmail());
        return new LoginResponse(token);
    }
}
