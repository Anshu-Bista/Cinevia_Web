import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './entities/user.entity.js';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>
  ){}
  async create(createUserDto: CreateUserDto) {
    //check duplicate emails
    const email = createUserDto.email.toLowerCase();
    const existingEmail = await this.userModel.findOne({email});
    if(existingEmail){
      throw new BadRequestException("Email already exists");
    }
    //check duplicate phone numbers
    const existingPhone = await this.userModel.findOne({
      phone_number: createUserDto.phone_number,
    });
    if(existingPhone){
      throw new BadRequestException("Phone number already exists");
    }
    //check password confirmation
    if(createUserDto.password !== createUserDto.confirmPassword){     //strict inequality
      throw new BadRequestException("Password and confirm password do not match");
    }

    //hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(
      createUserDto.password,
      salt,
    );

    //create user
    const user = new this.userModel({
      full_name: createUserDto.full_name,
      email,
      password: hashedPassword,
      phone_number: createUserDto.phone_number,
      profile_picture: createUserDto.profile_picture,
      preferred_branch: createUserDto.preferred_branch,
      preferred_language: createUserDto.preferred_language,
      role:'user',
    });
    //duplicate-key error handling
    try {
      await user.save();
      console.log('Database:', this.userModel.db.name);
console.log('Collection:', this.userModel.collection.name);
    } catch (error: any) {
      if (error.code === 11000) {
        throw new BadRequestException('Email or phone number already exists');
      }
    
      throw error;
    }
    return {
      message:'Registration successful',
      user:{
        id: user._id,
      full_name: user.full_name,
      email: user.email,
      phone_number: user.phone_number,
      profile_picture: user.profile_picture,
      preferred_branch: user.preferred_branch,
      preferred_language: user.preferred_language,
      role: user.role,
      },
    };
  }

  findAll() {
    return `This action returns all users`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
