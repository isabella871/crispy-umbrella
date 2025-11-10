import { Component, signal } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-counter-page',
  templateUrl: './counter-page.component.html',
  styleUrl: './counter-page.component.css',
  imports: [RouterLink]
})

export class CounterPageComponent{
  counter = 0;
  counterSignal = signal(0);

  increaseBy(value: number){
    this.counter += value
    this.counterSignal.update((current) => current + value)
  }

  resetCounter(value: number){
    this.counter = 0;
    this.counterSignal.set(0);
  }
}
