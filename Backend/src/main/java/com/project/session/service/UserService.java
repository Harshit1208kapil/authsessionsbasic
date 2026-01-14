package com.project.session.service;

import com.project.session.dto.LoginDTO;
import com.project.session.dto.SignUpDTO;

public interface UserService {

    public LoginDTO login(LoginDTO loginDTO);

    public SignUpDTO signUp(SignUpDTO signUpDTO);


}
