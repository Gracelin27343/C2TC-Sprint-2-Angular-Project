import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { StudentService } from './Student.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'student-module';

  studentDetails: any[] = [];
  selectedStudent: any = {};
  isEditMode: boolean = true;

  constructor(private studentService: StudentService) {
    this.getStudentDetails();
  }

  studentToUpdate = {
    id: null,
    name: "",
    department: "",
    registernumber: "",
    contactnumber: "",
    arrear: "",
    fees: ""
  };

  // ADD STUDENT
  addStudent(registerForm: NgForm) {
    this.studentService.registerStudent(registerForm.value).subscribe(
      (resp: any) => {
        console.log("Student added:", resp);
        registerForm.reset();
        this.getStudentDetails();
      },
      (err: any) => console.error(err)
    );
  }

  // GET ALL STUDENTS
  getStudentDetails() {
    this.studentService.getStudents().subscribe(
      (resp: any) => {
        console.log("Students:", resp);
        this.studentDetails = resp;
      },
      (err: any) => console.error(err)
    );
  }

  // DELETE STUDENT
  deleteStudent(student: any) {
    this.studentService.deleteStudent(student.id).subscribe(
      () => this.getStudentDetails(),
      (err) => console.error(err)
    );
  }
  // LOAD STUDENT INTO FORM FOR EDITING
  editStudent(student: any) {
    this.selectedStudent = { ...student };
    this.isEditMode = true;
  }
 
updateStudent() {
    this.studentService.updateStudent(this.selectedStudent.id,this.studentToUpdate).subscribe(
      (resp) => {
        console.log(resp);
        this.getStudentDetails();
         this.isEditMode = false;
      },
      (err) => {
        console.log(err);
      }
    );
}
}