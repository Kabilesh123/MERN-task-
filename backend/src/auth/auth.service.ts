import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';

import { Model } from 'mongoose';
import { Admin, AdminDocument } from 'src/users/schemas/admin.schema';



@Injectable()
export class AuthService {

  constructor(

    @InjectModel(Admin.name)
    private adminModel: Model<AdminDocument>,
  ) {}

  async login(body: any) {

    // CHECK EMAIL
    const user =
      await this.adminModel.findOne({
        email: body.email,
      });

    if (!user) {

      throw new UnauthorizedException(
        'Email not found',
      );
    }

    // CHECK PASSWORD
    if (user.password !== body.password) {

      throw new UnauthorizedException(
        'Invalid password',
      );
    }

    return {

      message: 'Login successful',

      user,
    };
  }
}