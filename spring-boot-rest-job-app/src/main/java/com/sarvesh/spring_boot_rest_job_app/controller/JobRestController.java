package com.sarvesh.spring_boot_rest_job_app.controller;

import com.sarvesh.spring_boot_rest_job_app.model.JobPost;
import com.sarvesh.spring_boot_rest_job_app.service.JobService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
//Whatever we return is a response body or JSON data, that's why we use @RestController
@CrossOrigin(origins = "http://localhost:3000")
//To connect two different ports, like react application (3000) and spring boot application (8080).
public class JobRestController {

    @Autowired
    private JobService service;

    //1. GET: Get all jobs
    @GetMapping(path="jobPosts", produces={"application/json"})
    //From server, if we want to send only the JSON data then use this above syntax.

    //@GetMapping("jobPosts")

    //@ResponseBody
    //When we use @Controller annotation, by default it thinks that we are returning a view name.
    //So to treat this return a JSON data we need to add a @ResponseBody annotation.
    //If all the methods here are only for REST, then no need to mention @ResponseBody annotation.
    //We can simply use @RestController

    //In getAllJobs() we are returning a list of objects, but on client side we are getting a JSON data, how?
    //There is library called "Jackson", which converts these list of objects into a JSON data.

    //Similarly, on client side, if we want this data in an XML format, we need to add one more dependency in pom.xml file.
    //Dependency: jackson-dataformat-xml
    public List<JobPost> getAllJobs()
    {
        return service.getAllJobs();
    }

    //2. GET: Retrieve a specific job using postId
    @GetMapping("jobPost/{postId}")
    //To retrieve a specific job using postId, we need a dynamic number to get diff posts.
    //To make it dynamic we give some random name to a variable and put it in a curly brackets and accept that variable in a
    //service method like getJobById().
    //But it is not sufficient, we need a @PathVaraible annotation.
    //It will check for the path and search for the variable in curly brackets like postId.
    //We can also provide a specific name to this variable in this annotation, if we have two diff variables like "jobPosts/{postId}/{postDesc}"
    public Optional<JobPost> getJobById(@PathVariable("postId") int postId)
    {
        return service.getJobById(postId);
    }

    //3. POST: Add a new job post
    //@PostMapping(path="jobPost", consumes={application/XML})
    //If we want to consume only XML data from client then use this above syntax.
    //We called it as a "Content Negotiation"
    @PostMapping("jobPost")
    //@ResponseBody - When we want to return the data from server to client, we use this annotation.
    //@RequestBody - When we want to send the data to the server or as a server you want to accept the data, we use this annotation.
    public void addJob(@RequestBody JobPost jobPost)
    {
        service.addJob(jobPost);
    }

    //4. PUT: Update a job post
    @PutMapping("jobPost")
    public Optional<JobPost> updateJob(@RequestBody JobPost jobPost) {
        service.updateJob(jobPost);
        return service.getJobById(jobPost.getPostId());
    }

    //5. DELETE: Delete a job post
    @DeleteMapping("jobPost/{postId}")
    public String deleteJob(@PathVariable("postId") int postId) {
        service.deleteJob(postId);
        return "Job Post Deleted Successfully.";
    }

    //6. Load
    @GetMapping("load")
    public String loadData()
    {
        service.load();

        return "Success!!!";
    }

    //7. Search by Keyword
    @GetMapping("jobPosts/keyword/{keyword}")
    public List<JobPost> searchByKeyword(@PathVariable("keyword") String keyword){
        return service.search(keyword);
    }
}
