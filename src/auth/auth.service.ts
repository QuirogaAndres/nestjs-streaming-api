import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { User } from './interfaces/user.interface';

@Injectable()
export class AuthService {
    constructor(private jwtService: JwtService) { }

    validateUser(username: string, password: string): User | null {
        if (username === 'admin' && password === '1234') {
            return { username, role: 'admin' };
        }
        return null;
    }

    login(user: User) {
        const secret = process.env.JWT_SECRET || 'supersecreto';
        const payload = { username: user.username, role: user.role };
        return { access_token: this.jwtService.sign(payload, { secret, expiresIn: '1h' }) };
    }

}
