import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-menubar',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './menubar.component.html',
  styleUrl: './menubar.component.scss'
})
export class MenubarComponent {

  formVisible = false;
  contactForm!: FormGroup;

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.contactForm = this.fb.group({
      input1: ['', [Validators.required, Validators.minLength(3)]],
      input2: ['', [Validators.required, Validators.minLength(3)]],
      input3: ['', [Validators.email, Validators.required]],
      input4: ['', [Validators.maxLength(100)]]
    });
  }

  openForm() {
    this.formVisible = true;
  }

  closeForm() {
    this.formVisible = false;
  }

  onSubmit(event: Event) {
    event.preventDefault();
    if (this.contactForm.valid) {
      const formData = this.contactForm.value;
      console.log('Form Data:', formData);


      this.contactForm.reset();
      this.closeForm();
    } else {
      this.contactForm.markAllAsTouched();
    }
  }
}
