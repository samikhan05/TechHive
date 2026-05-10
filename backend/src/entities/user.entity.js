import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id;

  @Column('varchar', { unique: true }) 
  email;

  @Column('varchar')
  password;

  @Column('varchar')
  name;

  @Column('varchar', { default: 'CUSTOMER' })
  role;

  @Column('varchar', { default: 'APPROVED' })
  status;

  @CreateDateColumn()
  createdAt;
}