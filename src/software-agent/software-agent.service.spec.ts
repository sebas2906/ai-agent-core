import { Test, TestingModule } from '@nestjs/testing';
import { SoftwareAgentService } from './software-agent.service';

describe('SoftwareAgentService', () => {
  let service: SoftwareAgentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SoftwareAgentService],
    }).compile();

    service = module.get<SoftwareAgentService>(SoftwareAgentService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
