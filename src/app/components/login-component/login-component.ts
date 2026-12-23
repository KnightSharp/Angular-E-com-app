import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth-service';

@Component({
  imports: [FormsModule],
  selector: 'app-login-component',
  styleUrl: './login-component.scss',
  templateUrl: './login-component.html',
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  email = '';
  password = '';
  errorMessage = '';
  isSubmitting = false;

  submit() {
    if (this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    this.authService.login(this.email.trim(), this.password).subscribe({
      next: isAuthenticated => {
        this.isSubmitting = false;
        if (!isAuthenticated) {
          this.errorMessage = 'Adresse e-mail ou mot de passe incorrect.';
          return;
        }

        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
        const destination =
          returnUrl?.startsWith('/') && !returnUrl.startsWith('//')
            ? returnUrl
            : '/order-history';
        this.router.navigateByUrl(destination);
      },
      error: (error: unknown) => {
        this.isSubmitting = false;
        console.error('Échec de la connexion.', error);
        this.errorMessage =
          'Impossible de contacter le serveur. Vérifiez que json-server est lancé.';
      },
    });
  }
}
