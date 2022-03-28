import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  courses = [
    {
      Course_Name: "Learn HTML",
      Number_Of_Lessons: "6 Lessons",
      course_img:"../../../assets/svg/vscode-icons_file-type-html.svg"
    },
    {
      Course_Name: "Learn CSS",
      Number_Of_Lessons: "8 Lessons",
      course_img:"../../../assets/svg/vscode-icons_file-type-css.svg"
    }
    ,
    {
      Course_Name: "Learn JavaScript",
      Number_Of_Lessons: "12 Lessons",
      course_img:"../../../assets/svg/vscode-icons_file-type-js-official.svg"
    }
    

  ]
  constructor() { }

  ngOnInit(): void {
  }

 

}
