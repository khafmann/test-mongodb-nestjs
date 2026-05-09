import { Controller, Get, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import { FilterByCityDto } from './dto/filter-by-city.dto';
import { FilterByAgeDto } from './dto/filter-by-age.dto';
import { FilterBySalaryDto } from './dto/filter-by-salary.dto';
import { SortBySalaryDto } from './dto/sort-by-salary.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('by-city')
  findByCity(@Query() dto: FilterByCityDto) {
    return this.usersService.findByCity(dto.city);
  }

  @Get('older-than')
  findOlderThan(@Query() dto: FilterByAgeDto) {
    return this.usersService.findOlderThan(dto.age);
  }

  @Get('sorted-by-salary')
  findSortedBySalary(@Query() dto: SortBySalaryDto) {
    return this.usersService.findSortedBySalary(dto.order);
  }

  @Get('salary-greater-than')
  findBySalaryGreaterThan(@Query() dto: FilterBySalaryDto) {
    return this.usersService.findBySalaryGreaterThan(dto.salary);
  }

  @Get('stats/avg-salary')
  getAvgSalary() {
    return this.usersService.getAvgSalary();
  }

  @Get('stats/count-by-city')
  getUsersCountByCity() {
    return this.usersService.getUsersCountByCity();
  }

  @Get('stats/salary-range')
  getSalaryRange() {
    return this.usersService.getSalaryRange();
  }
}