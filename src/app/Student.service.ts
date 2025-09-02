import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private API = "http://localhost:8081"; 

  constructor(private http: HttpClient) { }

  // Register
  public registerStudent(studentData: any) {
    return this.http.post(`${this.API}/Student`, studentData);
  }

  // Get all students
  public getStudents() {
    return this.http.get(`${this.API}/Student`);
  }

  // Get student by ID
  public getStudentById(studentId: any) {
    return this.http.get(`${this.API}/Student/${studentId}`);
  }

  // Delete student
  public deleteStudent(studentId: any) {
    return this.http.delete(`${this.API}/Student/${studentId}`);
  }

  // Update student details
 updateStudent(id: number, student: any)
 {
    return this.http.put(`${this.API}/Student/${student.studentId}`, student);
  }
}
