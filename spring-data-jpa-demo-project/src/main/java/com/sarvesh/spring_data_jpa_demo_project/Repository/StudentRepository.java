package com.sarvesh.spring_data_jpa_demo_project.Repository;

import com.sarvesh.spring_data_jpa_demo_project.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentRepository extends JpaRepository<Student, Integer> {

    //FindByName : A custom query search

    @Query("select s from Student s where s.name = ?1")
    //We don't have this method by default in JpaRepository, so we need to write a Query to find a particular name form the database table.
    //"?" is for parameter name used in this method like "name" and "1" means the first parameter.
    //If we have multiple parameters then we use 1, 2, 3 after "?".
    //But, the interesting thing is we don't need this Query annotation, for this method name and some other method names like "findByName".
    //JPA already has some methods preconfigured for us.
    //These methods should start with "findBy"
    //Because we have a name variable in Student class.
    //If we have other name like "findBySName" then we need a Query.
    List<Student> findByName(String name);
}
