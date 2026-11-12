package com.sarvesh.spring_data_jpa_demo_project;

import com.sarvesh.spring_data_jpa_demo_project.Repository.StudentRepository;
import com.sarvesh.spring_data_jpa_demo_project.model.Student;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.ApplicationContext;

import java.util.Optional;

@SpringBootApplication
public class SpringDataJpaDemoProjectApplication {

	public static void main(String[] args) {
		ApplicationContext context = SpringApplication.run(SpringDataJpaDemoProjectApplication.class, args);

		StudentRepository studentRepository = context.getBean(StudentRepository.class);

		Student s1 = context.getBean(Student.class);
		Student s2 = context.getBean(Student.class);
		Student s3 = context.getBean(Student.class);

		s1.setRollNo(101);
		s1.setName("Sarvesh");
		s1.setMarks(99);
//
//		s2.setRollNo(102);
//		s2.setName("Ritesh");
//		s2.setMarks(100);
//
//		s3.setRollNo(103);
//		s3.setName("Shruti");
//		s3.setMarks(100);
//
//		studentRepository.save(s1);
//		studentRepository.save(s2);
//		studentRepository.save(s3);

		//FindAll
		//System.out.println("All Records: " + studentRepository.findAll());

		//FindById
		//Optional<Student> s = studentRepository.findById(103);

		//System.out.println("Find By Id: " + s.orElse(new Student()));

		//FindByName
		//System.out.println(studentRepository.findByName("Sarvesh"));

		//Update
		//studentRepository.save(s1);

		//delete
		//studentRepository.delete(s1);
	}

}
