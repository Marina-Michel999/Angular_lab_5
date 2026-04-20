
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { DataService, Student } from '../data.service';

@Component({
  selector: 'app-students',
  templateUrl: './students.component.html',
  styleUrls: ['./students.component.css']
})
export class StudentsComponent  {

  students: Student[] = [];
  sub!: Subscription;

  constructor(private dataService: DataService) {}
  students$ = this.dataService.data$;
  // ngOnInit() {
  //   this.sub = this.dataService.data$.subscribe(data => {
  //     this.students = data;
  //   });
  // }

  deleteStudent(id: number) {
    this.dataService.deleteStudent(id);
  }

  // ngOnDestroy() {
  //   this.sub.unsubscribe();
  // }
}
