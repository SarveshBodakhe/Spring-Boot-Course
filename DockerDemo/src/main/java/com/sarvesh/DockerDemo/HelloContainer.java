package com.sarvesh.DockerDemo;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloContainer {

    @RequestMapping("/")
    public String greet(){
        return "Hello World!!";
    }
}
