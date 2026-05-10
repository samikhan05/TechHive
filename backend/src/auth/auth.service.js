import { Injectable, Dependencies, OnModuleInit, UnauthorizedException, ForbiddenException } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
@Dependencies(getRepositoryToken(User), JwtService)
export class AuthService {
  constructor(userRepository, jwtService) {
    this.userRepository = userRepository;
    this.jwtService = jwtService;
  }

  // <--- ADD THIS FUNCTION (Runs automatically when backend starts)
  async onModuleInit() {
    const adminEmail = 'super@techhive.com';
    const existingAdmin = await this.userRepository.findOne({ where: { email: adminEmail } });

    if (!existingAdmin) {
      console.log(' Seeding Super Admin...');
      const hashedPassword = await bcrypt.hash('admin123', 10);
      const superAdmin = this.userRepository.create({
        name: 'Super Admin',
        email: adminEmail,
        password: hashedPassword,
        role: 'SUPER_ADMIN',
        status: 'APPROVED'
      });
      await this.userRepository.save(superAdmin);
      console.log('✅ Super Admin created: super@techhive.com / admin123');
    }
  }

  //register and login functions
  async register(dto) {
    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const initialStatus = dto.role === 'ADMIN' ? 'PENDING' : 'APPROVED';

    const newUser = this.userRepository.create({
      name: dto.name,
      email: dto.email,
      password: hashedPassword,
      role: dto.role,
      status: initialStatus,
    });
    return this.userRepository.save(newUser);
  }

  async login(dto) {
    const user = await this.userRepository.findOne({ where: { email: dto.email } });
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const pwMatches = await bcrypt.compare(dto.password, user.password);
    if (!pwMatches) throw new UnauthorizedException('Invalid credentials');

    if (user.role === 'ADMIN' && user.status === 'PENDING') {
      throw new ForbiddenException('Your account is pending approval.');
    }
    if (user.role === 'ADMIN' && user.status === 'REJECTED') {
      throw new ForbiddenException('Your account request was rejected.');
    }

    const payload = { sub: user.id, email: user.email, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
      role: user.role,
      name: user.name
    };
  }
}