import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id;

  @Column('varchar')
  name;

  @Column('text') 
  description;

  @Column('decimal')
  price;

  @Column('varchar')
  imageUrl;

  @Column('varchar')
  category;

  @CreateDateColumn()
  createdAt;
}