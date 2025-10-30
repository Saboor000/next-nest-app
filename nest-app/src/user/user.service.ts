import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { User } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Constants } from 'src/utils/constants';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}
  async create(createUserDto: CreateUserDto): Promise<User> {
    // ✅ Check if email already exists
    const existingUser = await this.usersRepository.findOne({
      where: { email: createUserDto.email },
    });
    if (existingUser) {
      throw new BadRequestException('Email already exists');
    }

    // ✅ Check if admin already exists (only 1 allowed)
    if (createUserDto.role?.toUpperCase() === Constants.ROLES.ADMIN_ROLE) {
      const existingAdmin = await this.usersRepository.findOne({
        where: { role: Constants.ROLES.ADMIN_ROLE },
      });
      if (existingAdmin) {
        throw new BadRequestException('An admin user already exists.');
      }
    }

    // ✅ Hash password
    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    // ✅ Create normal user or admin (if first one)
    const user = this.usersRepository.create({
      firstname: createUserDto.firstname,
      lastname: createUserDto.lastname,
      email: createUserDto.email,
      password: hashedPassword,
      role:
        createUserDto.role?.toUpperCase() === Constants.ROLES.ADMIN_ROLE
          ? Constants.ROLES.ADMIN_ROLE
          : Constants.ROLES.NORMAL_USER_ROLE,
    });

    return await this.usersRepository.save(user);
  }

  async findAll(): Promise<User[]> {
    const users = await this.usersRepository.find();

    if (users.length === 0) {
      throw new NotFoundException('No users found');
    }

    return users;
  }

  async findOne(id: number): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id } });

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return user;
  }

  // Find User by Email
  async findUserByEmail(email: string): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { email } });
    if (!user) throw new NotFoundException('User not found: ' + email);
    return user;
  }

  update(id: number) {
    return `This action updates a #${id} user`;
  }

  async remove(id: number): Promise<{ message: string }> {
    const result = await this.usersRepository.delete(id);

    if (result.affected === 0) {
      // No rows were deleted → user does not exist
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return { message: 'User deleted successfully' };
  }
}
