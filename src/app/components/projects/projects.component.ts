import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent implements OnInit {

  projects = [
    {title:'Pureflyt', date : 'Aug 2022', description : 'FMS for Airbus A320 - flight management system which helps in navigation of the aircraft and helps in its performance.', role:'Software development' },
    {title:'DroneNextGen', date: 'Aprl 2025', description : 'An inhouse website which manages the purchase orders and other related files from the suppliers', role:'Fullstack development' }
  ];

  constructor() { }

  ngOnInit(): void {
  }

}
