import { Injectable, Dependencies } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Order } from '../entities/order.entity';

@Injectable()
@Dependencies(getRepositoryToken(Order))
export class OrdersService {
  constructor(ordersRepository) {
    this.ordersRepository = ordersRepository;
  }

  create(order) {
    return this.ordersRepository.save(order);
  }

  findAll() {
    return this.ordersRepository.find();
  }

  //Update Method
  update(id, data) {
    return this.ordersRepository.update(id, data);
  }
}