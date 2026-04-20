import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Student {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  gender: 'Male' | 'Female';
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  department: string;
  level: number;
  GPA: number;
  enrollmentDate: string;
  isActive: boolean;
}
@Injectable({
  providedIn: 'root'
})
export class DataService {

  private dataSubject = new BehaviorSubject<Student[]>([]);

  data$ = this.dataSubject.asObservable();

  addStudent(student: Student) {
    const currentData = this.dataSubject.value;
    this.dataSubject.next([...currentData, student]);
  }
  deleteStudent(id: number) {
    const currentData = this.dataSubject.value;
    const updatedData = currentData.filter(student => student.id !== id);
    this.dataSubject.next(updatedData);
  }

}
