import { Controller, Get, Post, Patch, Body, Param, Bind, Dependencies } from '@nestjs/common';
import { OrdersService } from './orders.service';

@Controller('orders')
@Dependencies(OrdersService)
export class OrdersController {
  constructor(ordersService) {
    this.ordersService = ordersService;
  }

  @Post()
  @Bind(Body())
  create(createOrderDto) {
    // Basic validation
    if (!createOrderDto.items || !createOrderDto.totalAmount) {
      throw new Error("Invalid Order Data");
    }
    // Default status
    createOrderDto.status = 'Pending';
    return this.ordersService.create(createOrderDto);
  }

  @Get()
  findAll() {
    return this.ordersService.findAll();
  }

 //update order status
  @Patch(':id')
  @Bind(Param('id'), Body())
  updateStatus(id, body) {
    return this.ordersService.update(id, body); 
  }
}