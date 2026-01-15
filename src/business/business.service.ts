import { Injectable } from '@nestjs/common';
import { CreateBusinessDto } from './dto/create-business.dto';
import { UpdateBusinessDto } from './dto/update-business.dto';
import { SoftwareBusinessDbService } from 'src/software-business-db/software-business-db.service';

@Injectable()
export class BusinessService {

  constructor(private businessDB:SoftwareBusinessDbService){}

  async create(createBusinessDto: CreateBusinessDto) {
    try {
      await this.businessDB.createBusinessData(createBusinessDto);
      return {
        message: 'Business Added correctly',
        sucess: true
      }
    } catch (error) {
      return {
        message: error,
        sucess: false
      }
    }
  }

  findAll() {
    return `This action returns all business`;
  }

  findOne(id: number) {
    return `This action returns a #${id} business`;
  }

  update(id: number, updateBusinessDto: UpdateBusinessDto) {
    return `This action updates a #${id} business`;
  }

  remove(id: number) {
    return `This action removes a #${id} business`;
  }
}
