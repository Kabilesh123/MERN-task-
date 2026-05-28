import {
  Prop,
  Schema,
  SchemaFactory,
} from '@nestjs/mongoose';

import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({
  timestamps: true,
})
export class User {

  @Prop({
    required: true,
  })
  profileImage!: string;

  @Prop({
    required: true,
  })
  name!: string;

  @Prop({
    required: true,
  })
  email!: string;

  @Prop({
    type: [String],
    default: [],
  })
  hobbies!: string[];

   @Prop({
    default: "Admin",
  })
  updatedBy!: string;

}

export const UserSchema =
  SchemaFactory.createForClass(User);