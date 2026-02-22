import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';

import { EmailService } from '../../../services/email.service';

@Component({
  selector: 'app-contact-mail',
  templateUrl: './contact-mail.html',
  styleUrls: ['./contact-mail.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, InputTextModule, ButtonModule]
})
export class ContactMailComponent {
  email = '';
  isSubmitting = false;

  constructor(private emailService: EmailService) { }

  onSubmit() {
    if (!this.email) return;

    this.isSubmitting = true;

    const contactData = {
      name: 'Newsletter/Footer Lead',
      email: this.email,
      phone: 'Not provided',
      subject: 'Newsletter Subscription / Quick Contact',
      message: `User subscribed/requested contact via footer email: ${this.email}`,
      wantsUpdates: true
    };

    this.emailService.sendContactFormNotification(contactData).subscribe({
      next: () => {
        this.isSubmitting = false;
        alert('Thank you for your interest! We\'ll contact you soon.');
        this.email = '';
      },
      error: (error) => {
        console.error('Email submission failed:', error);
        this.isSubmitting = false;
        // Even if it fails (e.g. CORS), it's better to show a message or handle it gracefully
        alert('Thank you for your interest! We\'ll contact you soon.');
        this.email = '';
      }
    });
  }
}
