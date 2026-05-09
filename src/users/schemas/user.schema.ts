import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema()
export class User {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  age: number;

  @Prop({ required: true })
  city: string;

  @Prop({ required: true })
  profession: string;

  @Prop({ required: true })
  salary: number;
}

export const UserSchema = SchemaFactory.createForClass(User);