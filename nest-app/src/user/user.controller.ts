import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ValidationPipe,
  UseGuards,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { RoleGuard } from 'src/auth/guards/role.guard';
import { Constants } from 'src/utils/constants';
import { JwtGuard } from 'src/auth/guards/jwt.guard';

@Controller('/user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('/signup')
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @Get('/findall')
  @UseGuards(JwtGuard)
  findAll() {
    return this.userService.findAll();
  }

  @Get('/findbyId/:id')
  @UseGuards(JwtGuard)
  findOne(@Param('id') id: string) {
    return this.userService.findOne(+id);
  }

  @Get('findemail')
  findUserByEmail(email: string) {
    return this.userService.findUserByEmail(email);
  }

  @Delete('/deletebyid/:id')
  @UseGuards(JwtGuard, new RoleGuard(Constants.ROLES.ADMIN_ROLE))
  remove(@Param('id') id: string) {
    return this.userService.remove(+id);
  }
}
