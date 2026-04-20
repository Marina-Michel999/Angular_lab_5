import { Component } from '@angular/core';
import { Student } from '../data.service';
import { DataService } from '../data.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-student-details',
  templateUrl: './student-details.component.html',
  styleUrls: ['./student-details.component.css']
})
export class StudentDetailsComponent {
  student?: Student;
    constructor(
    private route: ActivatedRoute,
    private dataService: DataService
  ) {}
    ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.dataService.data$.subscribe((students: Student[]) => {
    this.student = students.find(s => s.id === id);
    console.log(this.student);
    });
  }


}
