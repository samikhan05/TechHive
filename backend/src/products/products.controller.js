import { Controller, Get, Post, Patch, Delete, Body, Param, Bind, Dependencies } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
@Dependencies(ProductsService)
export class ProductsController {
  constructor(productsService) {
    this.productsService = productsService;
  }

  @Post()
  @Bind(Body())
  create(dto) {
    return this.productsService.create(dto);
  }

  @Get()
  findAll() {
    return this.productsService.findAll();
  }

  @Patch(':id')
  @Bind(Param('id'), Body())
  update(id, updateProductDto) {
    return this.productsService.update(id, updateProductDto);
  }

  @Delete(':id')
  @Bind(Param('id'))
  remove(id) {
    return this.productsService.remove(id);
  }
}