package com.project.session.service.impl;

import com.project.session.dto.LoginDTO;
import com.project.session.dto.SignUpDTO;
import com.project.session.entity.User;
import com.project.session.repository.UserRepository;
import com.project.session.service.UserService;
import org.springframework.stereotype.Service;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    public UserServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public LoginDTO login(LoginDTO loginDTO) {

        User user = userRepository
                .findByUserName(loginDTO.getUserName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!user.getPassword().equals(loginDTO.getPassword())) {
            throw new RuntimeException("Wrong password");
        }

        return new LoginDTO(user.getUserName(), user.getPassword());
    }

    @Override
    public SignUpDTO signUp(SignUpDTO signUpDTO) {

        User user = new User();
        user.setUserName(signUpDTO.getUserName());
        user.setEmail(signUpDTO.getEmail());
        user.setPassword(signUpDTO.getPassword()); // plain-text for now

        userRepository.save(user);

        return signUpDTO;
    }
}
