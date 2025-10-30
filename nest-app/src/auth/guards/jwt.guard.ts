import { ExecutionContext, Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Observable } from 'rxjs';
import { Constants } from 'src/utils/constants';

@Injectable()
export class JwtGuard extends AuthGuard('jwt') {
  canActivate(context: ExecutionContext) {
    const ctx = context.switchToHttp();
    const request = ctx.getRequest<Request>();

    for (let x = 0; x < Constants.ROLES.BYPASS_URLS.length; x++) {
      if (request.url == Constants.ROLES.BYPASS_URLS[x]) return true;
    }

    return super.canActivate(context);
  }
}
