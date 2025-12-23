import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { GradesComponent } from './grades/grades.component';
import { EmailComponent } from './email/email.component';
import { ParentComponent } from './parent/parent.component';
import { TechnicianComponent } from './technician/technician.component';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,CommonModule,GradesComponent,EmailComponent,ParentComponent,TechnicianComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

 grade=[{profession:'english',grade:99},
        {profession:'math',grade:98},
        {profession:'nature',grade:53},
        {profession:'Sciences',grade:100},
        {profession:'grammar',grade:98},
 ];
averageScore: number = 0;

  constructor() {
    this.avg();
  }

  avg() {
    const totalScore = this.grade.reduce((acc, g) => acc + g.grade, 0);
    this.averageScore = totalScore / this.grade.length;
  }
}

