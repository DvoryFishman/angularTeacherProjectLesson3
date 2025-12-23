import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
@Component({
  selector: 'app-email',
  standalone: true,
  imports: [NgIf],
  templateUrl: './email.component.html',
  styleUrl: './email.component.css'
})
export class EmailComponent {
  email: string = '';
  message: string = 'חובה למלא כתובת מייל';
  showMessage: boolean = false;
  charEbrue: any[] = ['/', 'ק', 'ר', 'א', 'ט', 'ו', 'ן', 'ם', 'פ', 'ש', 'ד', 'ג', 'כ', 'ע', 'י', 'ח', 'ל', 'ך', 'ף', 'ז', 'ס', 'ב', 'ה', 'נ', 'מ', 'צ', 'ת', 'ץ'];
  charEnglish: any[] = ['q', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', 'z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.'];
  changeLan(e: any) {
    const i = this.charEbrue.indexOf(e.key);
    if (i >= 0) {
      e = this.charEnglish[i];
      this.email += e;
    }
    else {
      if (this.charEnglish.indexOf(e.key) >= 0||e.key>=0&&e.key<=9)
        this.email += e.key;
      if (e.key == "Enter")
        alert(`כתובת המייל שנקלטה היא ${this.email}`);
    }
    console.log(e.key);
  }
  buttonEending() {
   alert(`כתובת המייל שנקלטה היא ${this.email} @gmail.com`);
   this.email+="@gmail.com";
  }
  //  keyName(e: any) {

  // }
}
