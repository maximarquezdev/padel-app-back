/* import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { BaseEntity } from '../../../../core/schemas/base.schema';
import * as softDeletePlugin from 'mongoose-delete';
import { Document, Types } from 'mongoose';

export type GamesDocument = Games & Document;

@Schema({ timestamps: true })
export class Games extends BaseEntity {
  @Prop({ required: true })
  userId1: Types.ObjectId;

  @Prop()
  userId2?: Types.ObjectId;

  @Prop()
  userId3?: Types.ObjectId;

  @Prop()
  userId4?: Types.ObjectId;

  @Prop()
  gameType: string;

  @Prop()
  date: Date;

  @Prop()
  timeStart: Date;

  @Prop()
  timeEnd: Date;

  @Prop()
  price: string;

  @Prop({ required: true, type: String })
  city: string;

  @Prop({ required: true, type: String })
  address: string;

  @Prop({ required: true, type: Boolean, default: false })
  private: boolean;

  @Prop()
  description?: string;
}

export const GamesSchema = SchemaFactory.createForClass(Games);

GamesSchema.plugin(softDeletePlugin);
GamesSchema.index({ email: 1 });
 */

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { User } from './user.schema';

@Entity('games')
export class Games {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // Usuarios participantes como array de strings (UUIDs de Users)

  @Column({ nullable: true })
  gameType?: string;

  @Column({ type: 'timestamptz', nullable: true })
  date?: Date;

  @Column({ type: 'timestamptz', nullable: true })
  timeStart?: Date;

  @Column({ type: 'timestamptz', nullable: true })
  timeEnd?: Date;

  @Column({ nullable: true })
  price?: string;

  @Column()
  city: string;

  @Column()
  address: string;

  @Column({ default: false })
  private: boolean;

  @Column({ nullable: true })
  description?: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToMany(() => User, (user) => user.games)
  @JoinTable()
  users: User[];
}
