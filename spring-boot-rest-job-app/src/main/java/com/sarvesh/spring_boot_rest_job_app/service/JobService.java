package com.sarvesh.spring_boot_rest_job_app.service;

import com.sarvesh.spring_boot_rest_job_app.model.JobPost;
import com.sarvesh.spring_boot_rest_job_app.repository.JobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

@Service
public class JobService {

    @Autowired
    private JobRepository jobRepository;

    //This jobPost object is called as DTO: Data Transfer Object
    public void addJob(JobPost jobPost)
    {
        jobRepository.save(jobPost);
    }

    public List<JobPost> getAllJobs()
    {
        return jobRepository.findAll();
    }

    public Optional<JobPost> getJobById(int postId) {
        return jobRepository.findById(postId);
    }

    public void updateJob(JobPost jobPost) {
        jobRepository.save(jobPost);
    }

    public void deleteJob(int postId) {
        jobRepository.deleteById(postId);
    }

    public void load() {
        List<JobPost> jobs = new ArrayList<>(Arrays.asList(
                new JobPost(1, "Java Developer",
                        "Develop and maintain Java applications using Spring Boot and REST APIs.",
                        2, Arrays.asList("Java", "Spring Boot", "MySQL")),

                new JobPost(2, "Frontend Developer",
                        "Build responsive and interactive web applications using React.",
                        1, Arrays.asList("HTML", "CSS", "JavaScript", "React")),

                new JobPost(3, "Full Stack Developer",
                        "Work on frontend and backend development for enterprise applications.",
                        3, Arrays.asList("Java", "Spring Boot", "React", "MySQL")),

                new JobPost(4, "Python Developer",
                        "Develop backend services and automation scripts using Python.",
                        2, Arrays.asList("Python", "Django", "REST API", "PostgreSQL")),

                new JobPost(5, "DevOps Engineer",
                        "Manage CI/CD pipelines and maintain cloud infrastructure.",
                        3, Arrays.asList("Docker", "Kubernetes", "AWS", "Jenkins"))
        ));

        jobRepository.saveAll(jobs);
    }

    public List<JobPost> search(String keyword) {
        return jobRepository.findByPostProfileContainingOrPostDescContaining(keyword, keyword);

    }
}


//private final List<JobPost> jobs = new ArrayList<>(Arrays.asList(
//
//        new JobPost(1, "Java Developer",
//                "Develop and maintain Java applications using Spring Boot and REST APIs.",
//                2, Arrays.asList("Java", "Spring Boot", "MySQL")),
//
//        new JobPost(2, "Frontend Developer",
//                "Build responsive and interactive web applications using React.",
//                1, Arrays.asList("HTML", "CSS", "JavaScript", "React")),
//
//        new JobPost(3, "Full Stack Developer",
//                "Work on frontend and backend development for enterprise applications.",
//                3, Arrays.asList("Java", "Spring Boot", "React", "MySQL")),
//
//        new JobPost(4, "Python Developer",
//                "Develop backend services and automation scripts using Python.",
//                2, Arrays.asList("Python", "Django", "REST API", "PostgreSQL")),
//
//        new JobPost(5, "DevOps Engineer",
//                "Manage CI/CD pipelines and maintain cloud infrastructure.",
//                3, Arrays.asList("Docker", "Kubernetes", "AWS", "Jenkins")),
//
//        new JobPost(6, "Spring Boot Developer",
//                "Design scalable backend applications using Spring Boot and microservices.",
//                2, Arrays.asList("Java", "Spring Boot", "Hibernate", "REST API")),
//
//        new JobPost(7, "React Developer",
//                "Create reusable UI components and responsive web pages using React.",
//                2, Arrays.asList("React", "JavaScript", "HTML", "CSS")),
//
//        new JobPost(8, "Software Engineer",
//                "Develop, test, debug, and maintain software applications.",
//                1, Arrays.asList("Java", "OOP", "DSA", "Git")),
//
//        new JobPost(9, "Backend Developer",
//                "Build secure backend services and integrate applications with databases.",
//                3, Arrays.asList("Java", "Spring MVC", "REST API", "MySQL")),
//
//        new JobPost(10, "Data Analyst",
//                "Analyze business data and develop dashboards to support decisions.",
//                2, Arrays.asList("Python", "SQL", "Excel", "Power BI")),
//
//        new JobPost(11, "Machine Learning Engineer",
//                "Build, train, and evaluate machine learning models.",
//                2, Arrays.asList("Python", "TensorFlow", "Scikit-learn", "Pandas")),
//
//        new JobPost(12, "Android Developer",
//                "Develop and maintain Android mobile applications.",
//                2, Arrays.asList("Java", "Kotlin", "Android Studio", "REST API")),
//
//        new JobPost(13, "QA Automation Engineer",
//                "Design automated test cases and ensure application quality.",
//                2, Arrays.asList("Selenium", "Java", "JUnit", "Jenkins")),
//
//        new JobPost(14, "Cloud Engineer",
//                "Deploy cloud infrastructure and improve system availability.",
//                3, Arrays.asList("AWS", "Docker", "Linux", "Terraform")),
//
//        new JobPost(15, "UI Developer",
//                "Convert UI designs into responsive and maintainable web interfaces.",
//                1, Arrays.asList("HTML", "CSS", "JavaScript", "Bootstrap")),
//
//        new JobPost(16, "Microservices Developer",
//                "Develop distributed applications using microservices architecture.",
//                4, Arrays.asList("Java", "Spring Boot", "Microservices", "Docker")),
//
//        new JobPost(17, "Database Developer",
//                "Design database schemas and optimize SQL queries.",
//                3, Arrays.asList("SQL", "MySQL", "PostgreSQL", "Database Design")),
//
//        new JobPost(18, "Node.js Developer",
//                "Build server-side applications and RESTful APIs.",
//                2, Arrays.asList("Node.js", "Express.js", "JavaScript", "MongoDB")),
//
//        new JobPost(19, "Cybersecurity Engineer",
//                "Identify application security risks and implement secure development practices.",
//                3, Arrays.asList("Network Security", "Linux", "Python", "OWASP")),
//
//        new JobPost(20, "AI Application Developer",
//                "Develop AI-powered applications and integrate language model APIs.",
//                2, Arrays.asList("Python", "REST API", "LLM", "Git"))
//));