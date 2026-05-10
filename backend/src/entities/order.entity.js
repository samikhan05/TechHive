import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  id;

  @Column('varchar')
  customerName;

  @Column('text')
  address;

  @Column('decimal', { precision: 10, scale: 2 })
  totalAmount;

  @Column('json')
  items;

  @Column('varchar', { default: 'COD' }) 
  paymentMethod;

  @Column('varchar', { default: 'Pending' }) 
  status; 

  @CreateDateColumn()
  createdAt;
}