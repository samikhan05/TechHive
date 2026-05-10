import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';

//Feature Modules
import { AuthModule } from './auth/auth.module';
import { AdminModule } from './admin/admin.module';
import { ProductsModule } from './products/products.module';
import { OrdersModule } from './orders/orders.module';
import { ContactModule } from './contact/contact.module';

// Database Entities
import { User } from './entities/user.entity';
import { Product } from './entities/product.entity';
import { Order } from './entities/order.entity';
import { Contact } from './entities/contact.entity';

@Module({
  imports: [
    //Load .env file
    ConfigModule.forRoot({ isGlobal: true }),

    //Connect to Postgres
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [User, Product, Order, Contact],
      synchronize: true, // Auto-creates tables
    }),

    //Load Feature Modules
    AuthModule,
    AdminModule,
    ProductsModule,
    OrdersModule,
    ContactModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }