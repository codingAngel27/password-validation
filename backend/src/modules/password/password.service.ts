import { Injectable } from '@nestjs/common';

@Injectable()
export class PasswordService {
    validatePassword(password: string) {
        const errors: string[] = [];

        const minLength = 8;
        const maxLength = 20;
        const hasUppercase = /[A-Z]/.test(password);
        const hasLowercase = /[a-z]/.test(password);
        const hasNumber = /\d/.test(password);
        const hasSymbol = /[!@#$%^&*()\-_+=\[\]{};:'",.<>/?\\|]/.test(password);
        const hasSpace = /\s/.test(password);

        if (!password || password.length < minLength || password.length > maxLength){
            errors.push(`Debe tener entre ${minLength} y ${maxLength} caracteres`);
        }
        if (!hasUppercase)
            errors.push('Debe contener al menos una letra mayúscula');
        if (!hasLowercase)
            errors.push('Debe contener al menos una letra minúscula');
        if (!hasNumber) errors.push('Debe contener al menos un número');
        if (!hasSymbol) errors.push('Debe contener al menos un símbolo especial');
        if (hasSpace) errors.push('No puede contener espacios');

        const strength = this.calculateStrength(password, {
            hasUppercase,
            hasLowercase,
            hasNumber,
            hasSymbol,
            hasSpace,
        });

        return {
            valida: errors.length === 0,
            errores: errors,
            fuerza: strength,
        };
    }

    private calculateStrength(
        password: string,
        { hasUppercase, hasLowercase, hasNumber, hasSymbol, hasSpace },
    ): string {
        if (!password || hasSpace || password.length < 8) return 'Débil';

        let score = 0;
        if (password.length >= 8) score++;
        if (hasUppercase) score++;
        if (hasLowercase) score++;
        if (hasNumber) score++;
        if (hasSymbol) score++;

        if (score <= 2) return 'Débil';
        if (score === 3 || score === 4) return 'Media';
        return 'Alta';
    }

}
