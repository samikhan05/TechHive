import { Controller, Get, Patch, Delete, Param, Body, Bind, Dependencies } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { Order } from '../entities/order.entity';
import { Product } from '../entities/product.entity';

@Controller('admin')
@Dependencies(getRepositoryToken(User), getRepositoryToken(Order), getRepositoryToken(Product))
export class AdminController {
  constructor(userRepository, orderRepository, productRepository) {
    this.userRepository = userRepository;
    this.orderRepository = orderRepository;
    this.productRepository = productRepository;
  }

  @Get('stats')
  async getDashboardStats() {
    //stats logic
    const totalOrders = await this.orderRepository.count();
    const totalProducts = await this.productRepository.count();
    const pendingAdmins = await this.userRepository.count({ where: { role: 'ADMIN', status: 'PENDING' } });
    const orders = await this.orderRepository.find();
    const totalSales = orders.reduce((sum, order) => sum + Number(order.totalAmount), 0);
    return { totalOrders, totalProducts, pendingAdmins, totalSales };
  }

  // <--- NEW: Get All Admins (For Super Admin Dashboard)
  @Get('users')
  async getAllAdmins() {
    return this.userRepository.find({ where: { role: 'ADMIN' } });
  }

  //Delete an Admin
  @Delete('users/:id')
  @Bind(Param('id'))
  async deleteAdmin(id) {
    return this.userRepository.delete(id);
  }

  //existing requests code
  @Get('requests')
  async getPendingRequests() {
    return this.userRepository.find({ where: { role: 'ADMIN', status: 'PENDING' } });
  }

  @Patch('approve/:id')
  @Bind(Param('id'), Body())
  async approveAdmin(id, body) {
    await this.userRepository.update(id, { status: body.status });
    return { message: `User ${body.status}` };
  }
}