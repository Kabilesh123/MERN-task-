import { Prop } from "@nestjs/mongoose";

export class createUserDto{
    @Prop()
      profileImage!: string;
    
      @Prop({
        required: true,
      })
      name!: string;
    
      @Prop({
        required: true,
        unique: true,
      })
      email!: string;
    
      @Prop({
        type: [String],
        default: [],
      })
      hobbies!: string[];
}