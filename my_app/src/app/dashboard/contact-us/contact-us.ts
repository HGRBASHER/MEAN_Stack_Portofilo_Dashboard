import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Icontuctus } from '../../core/models/contuctus.models';
import { ContuctusService } from '../../core/services/contuctus.service';

@Component({
  selector: 'app-contact-us',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact-us.html',
  styleUrl: './contact-us.css',
})
export class ContactUs implements OnInit {
  messages: Icontuctus[] = [];
  loading = false;

  constructor(private messageService: ContuctusService) {}

  ngOnInit() {
    this.loadMessages();
  }

  loadMessages() {
    this.loading = true;
    this.messageService.getMessages().subscribe({
      next: (messages) => {
        this.messages = messages;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading messages:', error);
        this.loading = false;
      }
    });
  }

  markAsRead(message: Icontuctus) {
    if (message.id && !message.read) {
      this.messageService.markAsRead(message.id).subscribe({
        next: (updatedMessage) => {
          message.read = true;
        },
        error: (error) => {
          console.error('Error marking message as read:', error);
        }
      });
    }
  }

  deleteMessage(messageId: string) {
    if (confirm('Are you sure you want to delete this message?')) {
      this.messageService.deleteMessage(messageId).subscribe({
        next: () => {
          this.messages = this.messages.filter(msg => msg.id !== messageId);
        },
        error: (error) => {
          console.error('Error deleting message:', error);
        }
      });
    }
  }

  deleteAllMessages() {
    if (confirm('Are you sure you want to delete ALL messages?')) {
      this.messageService.deleteAllMessages().subscribe({
        next: () => {
          this.messages = [];
        },
        error: (error) => {
          console.error('Error deleting all messages:', error);
        }
      });
    }
  }
}
