import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Admin, AdminDocument } from './schemas/admin.schema';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schem';

@Injectable()
export class UsersService {

  constructor(
    @InjectModel(Admin.name)
    private adminModel: Model<AdminDocument>,

     @InjectModel(User.name)
    private userModel: Model<UserDocument>,
  ) {}

  async createAdmin(data: any) {
    return this.adminModel.create(data);
  }

  async create(data: any) {
    return this.userModel.create(data);
  }

  async update(id: string, data: any) {

  return this.userModel.findByIdAndUpdate(
    id,
    data,
    {
      new: true,
    },
  );
}


async findAll() {

  return this.userModel.find();
}

}
