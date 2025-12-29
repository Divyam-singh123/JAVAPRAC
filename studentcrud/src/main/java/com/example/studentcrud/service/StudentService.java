package com.example.studentcrud.service;

import java.util.ArrayList;
import java.util.List;

import com.example.studentcrud.model.Student;

@Service
public class StudentService {

    private List<Student> students = new ArrayList<>();

    // CREATE
    public Student addStudent(Student student) {
        students.add(student);
        return student;
    }

    // READ
    public List<Student> getAllStudents() {
        return students;
    }

    // UPDATE
    public Student updateStudent(int id, Student newStudent) {
        for (Student s : students) {
            if (s.getId() == id) {
                s.setName(newStudent.getName());
                s.setCourse(newStudent.getCourse());
                return s;
            }
        }
        return null;
    }

    // DELETE
    public String deleteStudent(int id) {
        students.removeIf(s -> s.getId() == id);
        return "Student deleted successfully";
    }
}
