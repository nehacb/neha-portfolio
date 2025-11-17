import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent implements OnInit {

  description = "I am a software developer with experience in building modern, responsive websites. I am a software developer with experience in building modern, responsive websites. I am a software developer with experience in building modern, responsive websites. I am a software developer with experience in building modern, responsive websites. I am a software developer with experience in building modern, responsive websites. I am a software developer with experience in building modern, responsive websites."
  skills = ['Angular', 'TypeScript', 'Springboot', 'UI/UX'];
  constructor() { }

  ngOnInit(): void {
  }

}
