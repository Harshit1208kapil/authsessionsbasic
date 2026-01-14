package com.project.session.controller;

import com.project.session.dto.LoginDTO;
import com.project.session.dto.SignUpDTO;
import com.project.session.service.UserService;
import jakarta.servlet.http.HttpSession;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(
        origins = "http://localhost:5173",
        allowCredentials = "true"
)
@RequestMapping("/auth")
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService){
        this.userService = userService;
    }

    @PostMapping("/login")
    public LoginDTO userLogin(
            @RequestBody LoginDTO loginDTO,
            HttpSession session
    ){
        LoginDTO loggedInUser = userService.login(loginDTO);

        // create session
        session.setAttribute("USER", loggedInUser.getUserName());

        return loggedInUser;
    }

    @PostMapping("/signup")
    public SignUpDTO userSignup(@RequestBody SignUpDTO signUpDTO){
        return userService.signUp(signUpDTO);
    }

    @PostMapping("/logout")
    public void logout(HttpSession session) {
        session.invalidate();
    }
}
