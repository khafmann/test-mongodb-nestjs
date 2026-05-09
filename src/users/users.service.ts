import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<User>) {}

  findByCity(city: string) {
    return this.userModel.find({ city }).exec();
  }

  findOlderThan(age: number) {
    return this.userModel.find({ age: { $gt: age } }).exec();
  }

  findSortedBySalary(order: 'asc' | 'desc') {
    return this.userModel.find().sort({ salary: order === 'asc' ? 1 : -1 }).exec();
  }

  findBySalaryGreaterThan(salary: number) {
    return this.userModel.find({ salary: { $gt: salary } }).exec();
  }

  async getAvgSalary() {
    const result = await this.userModel.aggregate([
      { $group: { _id: null, avgSalary: { $avg: '$salary' } } },
    ]);
    return result[0] ?? { avgSalary: null };
  }

  getUsersCountByCity() {
    return this.userModel.aggregate([
      { $group: { _id: '$city', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
  }

  async getSalaryRange() {
    const result = await this.userModel.aggregate([
      {
        $group: {
          _id: null,
          maxSalary: { $max: '$salary' },
          minSalary: { $min: '$salary' },
        },
      },
    ]);
    return result[0] ?? { maxSalary: null, minSalary: null };
  }
}