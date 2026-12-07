import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Person } from '../person';
import { PersonLs } from '../person-ls';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {
  person: Person | undefined;
  personId = 0;

  constructor(
    private route: ActivatedRoute,
    private personLs: PersonLs
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.personId = Number(params['id']);
      this.person = this.personLs.getPerson(this.personId);
    });
  }
}
