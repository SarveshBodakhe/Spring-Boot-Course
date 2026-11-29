package com.sarvesh.spring_boot_rest_job_app.repository;

import com.sarvesh.spring_boot_rest_job_app.model.JobPost;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface JobRepository extends JpaRepository<JobPost, Integer>{

    //If you want a method which is not in the JPA by default, you can specify or create using DSL.

    List<JobPost> findByPostProfileContainingOrPostDescContaining(String postProfile, String postDesc);
}