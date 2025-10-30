import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
} from '@nestjs/common';
import { Constants } from 'src/utils/constants';

@Injectable()
export class RoleGuard implements CanActivate {
  private readonly requiredRole: string;

  constructor(requiredRole: string) {
    this.requiredRole = requiredRole;
  }

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user) {
      throw new ForbiddenException('User not found in request.');
    }

    if (user.role !== this.requiredRole) {
      throw new ForbiddenException(
        'You are not authorized to access this resource.',
      );
    }

    return true;
  }
}
