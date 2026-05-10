import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity()
export class Contact {
  @PrimaryGeneratedColumn()
  id;

  @Column('varchar')
  name;

  @Column('varchar', { unique: true })
  email;

  @Column('text')
  message;

  @CreateDateColumn()
  createdAt;
}