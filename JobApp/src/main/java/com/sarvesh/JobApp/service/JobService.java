package com.sarvesh.JobApp.service;

import com.sarvesh.JobApp.model.JobPost;
import com.sarvesh.JobApp.repository.JobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class JobService {

    @Autowired
    private JobRepository jobRepository;

    //This jobPost objects are called as DTO: Data Transfer Objects
    public void addJob(JobPost jobPost)
    {
        jobRepository.addJob(jobPost);
    }

    public List<JobPost> getAllJobs()
    {
        return jobRepository.getAllJobs();
    }
}
