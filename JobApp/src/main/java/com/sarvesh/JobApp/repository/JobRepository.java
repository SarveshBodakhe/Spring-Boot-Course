package com.sarvesh.JobApp.repository;

import com.sarvesh.JobApp.model.JobPost;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Repository
public class JobRepository {

    List<JobPost> jobs = new ArrayList<>(Arrays.asList(

            new JobPost(
                    1,
                    "Java Developer",
                    "Develop and maintain Java applications using Spring Boot and REST APIs.",
                    2,
                    Arrays.asList("Java", "Spring Boot", "MySQL")
            ),

            new JobPost(
                    2,
                    "Frontend Developer",
                    "Build responsive and interactive web applications using React.",
                    1,
                    Arrays.asList("HTML", "CSS", "JavaScript", "React")
            ),

            new JobPost(
                    3,
                    "Full Stack Developer",
                    "Work on both frontend and backend development for enterprise applications.",
                    3,
                    Arrays.asList("Java", "Spring Boot", "React", "MySQL")
            ),

            new JobPost(
                    4,
                    "Python Developer",
                    "Develop backend services and automation scripts using Python.",
                    2,
                    Arrays.asList("Python", "Django", "REST API", "PostgreSQL")
            ),

            new JobPost(
                    5,
                    "DevOps Engineer",
                    "Manage CI/CD pipelines, automate deployments, and maintain cloud infrastructure.",
                    3,
                    Arrays.asList("Docker", "Kubernetes", "AWS", "Jenkins")
            )
    ));

    public List<JobPost> getAllJobs()
    {
        return jobs;
    }

    public void addJob(JobPost job)
    {
        jobs.add(job);
        System.out.println(jobs);
    }
}
