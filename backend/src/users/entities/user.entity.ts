import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true, collection: 'users' })
export class User {
  @Prop({ type: String, enum: ['user', 'admin'], default: 'user' })
  role: string;

  @Prop({ required: true, trim: true })
  full_name: string;

  @Prop({ required: true, trim: true, unique: true, lowercase: true })
  email: string;

  @Prop({ required: true })
  password: string;

  @Prop({ required: true, unique: true })
  phone_number: string;

  @Prop({ default: null })
  profile_picture?: string;

  @Prop({ default: null })
  preferred_branch?: string;

  @Prop({ default: null })
  preferred_language?: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
