import { Injectable, Dependencies } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Product } from '../entities/product.entity';

@Injectable()
@Dependencies(getRepositoryToken(Product))
export class ProductsService {
  constructor(repo) {
    this.repo = repo;
  }

  create(dto) {
    return this.repo.save(dto);
  }

  findAll() {
    return this.repo.find();
  }

//edit and remove methods
  update(id, dto) {
    return this.repo.update(id, dto);
  }

  remove(id) {
    return this.repo.delete(id);
  }
}