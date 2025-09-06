import { Test, TestingModule } from '@nestjs/testing';
import { UserManagamentService } from './user-managament.service';

describe('UserManagamentService', () => {
  let service: UserManagamentService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UserManagamentService],
    }).compile();

    service = module.get<UserManagamentService>(UserManagamentService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
