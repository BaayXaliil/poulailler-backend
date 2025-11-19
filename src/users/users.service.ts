import { Injectable, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { User, UserDocument } from './users.schema';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
    constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) { }

    async create(createUserDto: CreateUserDto) {
        const existing = await this.userModel.findOne({ email: createUserDto.email });
        if (existing) throw new ConflictException('Email already used');
        const salt = await bcrypt.genSalt(10);
        const hashed = await bcrypt.hash(createUserDto.password, salt);
        const created = new this.userModel({ ...createUserDto, password: hashed });
        return created.save();
    }

    async findByEmail(email: string) {
        return this.userModel.findOne({ email }).exec();
    }

    async findById(id: string) {
        return this.userModel.findById(id).exec();
    }

    // méthode utile pour admin: lister
    async findAll() {
        return this.userModel.find().select('-password').exec();
    }
}
