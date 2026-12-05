/* eslint-disable @typescript-eslint/no-unsafe-argument */

import {
  BadRequestException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import * as bycrpt from 'bcrypt';
import { Model } from 'mongoose';
import { GoogleUser } from 'src/globals/googleUser.dto';
import { UploadService } from 'src/upload/upload.service';
import { OnBoardingDTO, SignInDTO, SignUpDTO } from 'src/user/dtos/user.dto';
import { User, UserDocument } from 'src/user/model/user.model';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private uploadService: UploadService,
    private jwt: JwtService,
  ) { }

  async signup(userDto: SignUpDTO) {
    const existingUser = await this.userModel.findOne({
      email: userDto.email,
    });
    if (existingUser) {
      throw new BadRequestException('User already exists');
    }
    const user: UserDocument = new this.userModel(userDto);
    await user.save();
    return this.generateJwtToken(user.id, user.email);
  }

  async signin(userDto: SignInDTO) {
    const user = await this.userModel.findOne({ email: userDto.email });
    if (!user) throw new NotFoundException('User Doesnt Exist');
    if (!user.password)
      throw new UnauthorizedException('Password doesnt exist for OAuth users');
    const correctPassword = await bycrpt.compare(
      userDto.password,
      user.password,
    );
    if (!correctPassword) throw new BadRequestException('Incorrect Password');
    return this.generateJwtToken(user.id, user.email);
  }

  async createGoogleUser(googleUserDto: GoogleUser) {
    let user = await this.userModel
      .findOne({ email: googleUserDto.email })
      .exec();
    if (!user) {
      // Download and save Google profile image
      let localImagePath = '';
      if (googleUserDto.picture) {
        try {
          localImagePath = await this.uploadService.downloadAndSaveImage(
            googleUserDto.picture,
          );
        } catch (error) {
          console.error('Failed to download Google profile image:', error);
          // Continue without image rather than failing
        }
      }
      user = new this.userModel({
        email: googleUserDto.email,
        fullName: googleUserDto.name,
        provider: 'google',
        isVerified: true,
        image: localImagePath || googleUserDto.picture, // Use local path or fallback to Google URL
      });
      await user.save();
    }
    const token = this.generateJwtToken(user.id, user.email);
    return token;
  }

  async fixForAllGoogleImage() {
    const user = await this.userModel.find({ provider: 'google' });
    if (!user) return { message: 'No users found' };
    user.forEach(async (user) => {
      // Already stored by us: /upload/image/<id> (current) or /uploads/<file>
      if (user.image?.startsWith('/upload')) return;
      const image = await this.uploadService.downloadAndSaveImage(user.image!);
      user.image = image;
      await user.save();
    });
  }
  async getMe(id: string) {
    const user = await this.userModel.findById(id);
    if (!user) return { message: 'Unauthenticated' };
    return user;
  }

  async findUserById(id: string) {
    const user = await this.userModel.findById(id);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  generateJwtToken(id: string, email: string) {
    const token = this.jwt.sign({
      id,
      email,
    });
    return token;
  }

  // async getMe(token: string) {
  //   const user = await this.jwt.verify(token);
  //   const dbUser = await this.userModel.findById(user.id);
  //   if (!dbUser) return { msg: 'User doesnt exist' };
  //   return dbUser;
  // }

  async onboard(id: string, email: string, onBoardDto: OnBoardingDTO) {
    const updatedUser = await this.userModel
      .findByIdAndUpdate(
        { _id: id, email },
        { ...onBoardDto, isOnBoarded: true },
        { new: true },
      )
      .select('-password');
    if (!updatedUser) throw new BadRequestException('User not found');

    return { success: true, user: updatedUser };
  }
}
