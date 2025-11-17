import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent implements OnInit {
  name = 'Neha';
  role = 'Software Developer'
  photoURL = 'assets/neha_cb.jpg';

  downloadResume(){
    window.open('assets/NehaCB_Resume.pdf', '_blank');
  }

  constructor() { }

  ngOnInit(): void {
  }

}
