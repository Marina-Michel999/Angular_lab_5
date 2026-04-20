import { Component } from '@angular/core';
import { DataService, Student } from '../data.service';

@Component({
  selector: 'app-add-student',
  templateUrl: './add-student.component.html',
  styleUrls: ['./add-student.component.css']
})
export class AddStudentComponent {
  student: Student = {
    id: 0,
    firstName: '',
    lastName: '',
    age: 0,
    gender: 'Male',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: '',
    department: '',
    level: 1,
    GPA: 0,
    enrollmentDate: '',
    isActive: true
  };

  constructor(private dataService: DataService) {}

  addStudent() {

    const newStudent: Student = {
      id: Date.now(),
      firstName: this.student.firstName,
      lastName: this.student.lastName,
      age: this.student.age,
      gender: this.student.gender,
      email: this.student.email,
      phone: this.student.phone,
      address: this.student.address,
      city: this.student.city,
      country: this.student.country,
      department: this.student.department,
      level: this.student.level,
      GPA: this.student.GPA,
      enrollmentDate: this.student.enrollmentDate,
      isActive: true
    };

    this.dataService.addStudent(newStudent);
    this.resetForm();
  }

  resetForm() {
    this.student = {
      id: 0,
      firstName: '',
      lastName: '',
      age: 0,
      gender: 'Male',
      email: '',
      phone: '',
      address: '',
      city: '',
      country: '',
      department: '',
      level: 1,
      GPA: 0,
      enrollmentDate: '',
      isActive: true
    };
  }
}
