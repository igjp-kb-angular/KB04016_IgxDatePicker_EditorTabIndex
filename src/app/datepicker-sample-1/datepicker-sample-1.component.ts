import { Component, ViewChild, ElementRef, ChangeDetectorRef } from "@angular/core";

@Component({
  selector: "app-datepicker-sample-1",
  styleUrls: ["./datepicker-sample-1.component.scss"],
  templateUrl: "./datepicker-sample-1.component.html"
})
export class DatepickerSample1Component {

  constructor(private cd: ChangeDetectorRef) {}

  @ViewChild('firstFocus', {static: false}) firstFocus: ElementRef;

  public focusOnFirst() {
    setTimeout(() => this.firstFocus["inputGroup"]["input"].focus(), 0);
  }

}
