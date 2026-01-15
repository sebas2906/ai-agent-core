import { Test, TestingModule } from '@nestjs/testing';
import { SoftwareBusinessDbService } from './software-business-db.service';

describe('SoftwareBusinessDbService', () => {
  let service: SoftwareBusinessDbService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SoftwareBusinessDbService],
    }).compile();

    service = module.get<SoftwareBusinessDbService>(SoftwareBusinessDbService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
