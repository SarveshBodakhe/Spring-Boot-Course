package com.sarvesh.JobApp.controller;

import com.sarvesh.JobApp.model.JobPost;
import com.sarvesh.JobApp.service.JobService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;

import java.util.List;

@Controller
public class JobController {

    @Autowired
    private JobService jobService;

    @GetMapping({"/", "home"})
    public String home()
    {
        return "home page in react";
    }

    @GetMapping("addJob")
    public String addJob()
    {
        return "add Job react page";
    }

    //RequestMapping by default works for get request
    //@RequestMapping("handleForm")

    //To deal with post request we have a @PostMapping

    //Here we are able to get the data from a user request to the controller
    //The data which you are sending getting stored in this job post object
    //And the same object we are using in react to show the data on a success page.
    @PostMapping("handleForm")
    public String handleForm(JobPost jobPost)
    {
        jobService.addJob(jobPost);
        return "success react page";
    }

    @GetMapping("viewAllJobs")
    public String viewAllJobs(Model model)
    {
        List<JobPost> jobs = jobService.getAllJobs();

        model.addAttribute("jobPosts", jobs);

        return "View all jobs react page";
    }
}
