import { Controller, Post, Get, Body, Bind, Dependencies } from '@nestjs/common';
import { ContactService } from './contact.service';

@Controller('contact')
@Dependencies(ContactService)
export class ContactController {
  constructor(service) {
    this.service = service;
  }

  @Post()
  @Bind(Body())
  sendMessage(body) {
    return this.service.create(body);
  }
}