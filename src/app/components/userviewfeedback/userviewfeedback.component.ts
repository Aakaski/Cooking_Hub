import { Component, OnInit } from '@angular/core';
import { Feedback } from 'src/app/models/feedback.model';
import { User } from 'src/app/models/user.model';
import { AuthService } from 'src/app/services/auth.service';
import { FeedbackService } from 'src/app/services/feedback.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-userviewfeedback',
  templateUrl: './userviewfeedback.component.html',
  styleUrls: ['./userviewfeedback.component.css']
})
export class UserviewfeedbackComponent implements OnInit {
  feedbackList: Feedback[] = [];
  errorMessage: string = '';
  user: User | null = null;

  constructor(private feedbackService: FeedbackService, private authService: AuthService) { }

  ngOnInit(): void {
    this.user = this.authService.currentUserValue;
    if (this.user) {
      this.loadFeedback();
    } else {
      Swal.fire({
        icon: 'error',
        title: 'User not logged in',
        text: 'Please log in to view feedback.',
      });
    }
  }

  loadFeedback(): void {
    if (!this.user) return;
    const userId = this.user.UserId;
    // console.log("User Id", userId);
    this.feedbackService.getFeedbackByUserId(userId).subscribe({
      next: (data) => {
        this.feedbackList = data;
      },
      error: (err: any) => {
        Swal.fire({
          icon: 'error',
          title: 'Oops something went wrong',
          text: 'Looks like our pigeons got lost',
        });
        return;
      }
    });
  }
}