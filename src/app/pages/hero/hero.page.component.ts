import { Component, signal } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-hero-page',
  templateUrl: './hero-page.component.html',
  styleUrl: './hero-page.component.css',
  imports: [RouterLink]
})

export class HeroPageComponent{
  name = signal('Ironman');
  age = signal(45);

  getHeroDescription(){
    return `${this.name} - ${this.age}`;
  }

  changeHero(){
    this.name.set('Spiderman');
    this.age.set(22)
  }

  changeAge(){
    
  }

  resetForm(){
    this.name.set('Ironman');
    this.age.set(45);
  }
}
