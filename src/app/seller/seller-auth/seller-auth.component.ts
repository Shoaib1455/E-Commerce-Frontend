import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SellerAuthService } from './seller-auth.service';

@Component({
    selector: 'app-seller-auth',
    templateUrl: './seller-auth.component.html',
    styleUrls: ['./seller-auth.component.scss']
})
export class SellerAuthComponent {

    loginForm: FormGroup;

    constructor(
        private fb: FormBuilder,
        private sellerauthservice: SellerAuthService,
        private router: Router
    ) {
        this.loginForm = this.fb.group({
            email: ['', [Validators.required, Validators.email]],
            password: ['', Validators.required],
            rememberMe: [false]
        });
    }

    login(): void {
        if (this.loginForm.invalid) {
            this.loginForm.markAllAsTouched();
            return;
        }

        this.sellerauthservice.login(this.loginForm.value).subscribe({
            next: (res) => {
                console.log("information send successfully");
                const token = res.body.token;
                localStorage.setItem('authToken', token);
                this.router.navigate(['/seller-dashboard']);
            },
            error: (err) => console.log("credentials not send error: ", err)
        });
    }
}
