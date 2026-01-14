package com.project.session.controller;

import com.project.session.dto.UserDTO;
import jakarta.servlet.http.HttpSession;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(
        origins = "http://localhost:5173",
        allowCredentials = "true"
)
@RequestMapping("/dashboard")
public class DashboardController {

    @GetMapping("/user")
    public UserDTO getUser(HttpSession session){

        String userName = (String) session.getAttribute("USER");

        if (userName == null) {
            throw new RuntimeException("Unauthorized");
        }

        return new UserDTO(1L, userName);
    }
}
