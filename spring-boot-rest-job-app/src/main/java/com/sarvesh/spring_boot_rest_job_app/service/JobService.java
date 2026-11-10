package com.sarvesh.spring_boot_rest_job_app.service;

import com.sarvesh.spring_boot_rest_job_app.model.JobPost;
import com.sarvesh.spring_boot_rest_job_app.repository.JobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class JobService {

    @Autowired
    private JobRepository jobRepository;

    //This jobPost object is called as DTO: Data Transfer Object
    public void addJob(JobPost jobPost)
    {
        jobRepository.addJob(jobPost);
    }

    public List<JobPost> getAllJobs()
    {
        return jobRepository.getAllJobs();
    }

    public JobPost getJobById(int postId) {
        return jobRepository.getJobById(postId);
    }

    public void updateJob(JobPost jobPost) {
        jobRepository.updateJob(jobPost);
    }

    public void deleteJob(int postId) {
        jobRepository.deleteJob(postId);
    }
}
