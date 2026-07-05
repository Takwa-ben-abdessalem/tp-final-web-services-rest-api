import { Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NextFunction, Request, Response } from 'express';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private readonly configService: ConfigService) {}

  use(req: Request, res: Response, next: NextFunction) {
    const expectedToken = this.configService.get<string>('ACCESS_TOKEN');
    const authorizationHeader = req.headers.authorization;
    const accessTokenHeader = req.headers['x-access-token'];

    const tokenFromBearer = authorizationHeader?.startsWith('Bearer ')
      ? authorizationHeader.replace('Bearer ', '').trim()
      : undefined;

    const tokenFromCustomHeader = Array.isArray(accessTokenHeader)
      ? accessTokenHeader[0]
      : accessTokenHeader;

    const receivedToken = tokenFromBearer || tokenFromCustomHeader;

    if (!expectedToken || receivedToken !== expectedToken) {
      throw new UnauthorizedException('Token manquant ou invalide');
    }

    next();
  }
}
