package com.sarvesh.spring_security_project.controller;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloController {

    @GetMapping("hello")
    public String Greet(HttpServletRequest request)
    {
        return "Hello World!!" + request.getSession().getId();
    }

    @GetMapping("about")
    public String about(HttpServletRequest request)
    {
        return "Sarvesh " + request.getSession().getId();
    }

    @GetMapping("contact")
    public String contact(HttpServletRequest request)
    {
        return "Contact to Sarvesh..." + request.getSession().getId();
    }
}
