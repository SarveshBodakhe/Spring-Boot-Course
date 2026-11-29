package com.sarvesh.spring_boot_rest_job_app.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.List;

//We are using private variables here. So to access these variables outside the class or package
//we need getters and setters for these variables
//to avoid this long lines of code, we used a lombok dependency in pom.xml file.
//These below annotations are part of lombok library.
@Data //helps to get the getters and setters for these private variables.
@NoArgsConstructor //Default constructor
@AllArgsConstructor //Constructor with parameters

@Component //To make it spring managed object or bean
@Entity
public class JobPost {

    //When we are sending the data from a form, and we want to display
    //this post details on a success page then this class is necessary
    //Basically this is a model class

    @Id
    private int postId;
    private String postProfile;
    private String postDesc;
    private int reqExperience;
    private List<String> postTechStack;
}

