import { Body, Controller, Get, Param, Patch, Post, Put, UploadedFile, UseInterceptors } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateAdminDto } from './dto/admin.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { extname } from 'path';
import { diskStorage } from 'multer';
import { createUserDto } from './dto/user.dto';

@Controller()
export class UsersController {

  constructor(
    private readonly usersService: UsersService,
  ) {}

  @Post('admin')
  createAdmin(@Body() body: CreateAdminDto) {
    return this.usersService.createAdmin(body);
  }

@Post('createUser')
@UseInterceptors(
  FileInterceptor('profileImage', {
    storage: diskStorage({

      destination: './uploads',

      filename: (req, file, callback) => {

        const uniqueName =
          Date.now() +
          extname(file.originalname);

        callback(null, uniqueName);
      },
    }),
  }),
)async createUser(
  @UploadedFile() file: any,
  @Body() body: createUserDto,
) {

  const newUser = {

    profileImage:
      `http://localhost:3000/uploads/${file.filename}`,

    name: body.name,

    email: body.email,

    hobbies: body.hobbies,
  };

  console.log(newUser);

  return this.usersService.create(newUser);
}

@Put('edit/:id')
@UseInterceptors(
  FileInterceptor('profileImage', {

    storage: diskStorage({

      destination: './uploads',

      filename: (req, file, callback) => {

        const uniqueName =
          Date.now() +
          extname(file.originalname);

        callback(null, uniqueName);
      },
    }),
  }),
)
async update(

  @Param('id') id: string,

  @UploadedFile() file: Express.Multer.File,

  @Body() body: createUserDto,
) {

  const updateData: any = {

    name: body.name,

    email: body.email,
  };

  // hobbies optional
  if (body.hobbies) {

   updateData.hobbies = body.hobbies;
  }

  // image optional
  if (file) {

    updateData.profileImage =
      `http://localhost:3000/uploads/${file.filename}`;
  }

  return this.usersService.update(
    id,
    updateData,
  );
}

// GET ALL USERS
@Get('users')
findAll() {

  return this.usersService.findAll();
}
}
