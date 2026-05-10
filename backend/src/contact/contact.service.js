import { Injectable, Dependencies } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Contact } from '../entities/contact.entity';

@Injectable()
@Dependencies(getRepositoryToken(Contact))
export class ContactService {
  constructor(repo) {
    this.repo = repo;
  }

  create(data) {
    return this.repo.save(data);
  }

  findAll() {
    return this.repo.find({ order: { createdAt: 'DESC' } });
  }
}