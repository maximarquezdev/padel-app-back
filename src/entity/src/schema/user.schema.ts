/* import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { BaseEntity } from '../../../../core/schemas/base.schema';
import * as softDeletePlugin from 'mongoose-delete';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User extends BaseEntity {
  @Prop({ required: true, unique: true })
  email: string;

  @Prop()
  emailVerified: boolean;

  @Prop({ required: true, type: String })
  firstName: string;

  @Prop({ required: true, type: String })
  lastName: string;

  @Prop()
  password?: string;

  @Prop()
  avatar?: string;

  @Prop()
  googleId?: string;

  @Prop({ default: 'pendiente' })
  status: string;

  @Prop({ required: true, type: String })
  city: string;

  @Prop()
  phone?: number;
}

export const UserSchema = SchemaFactory.createForClass(User);

UserSchema.plugin(softDeletePlugin);
UserSchema.index({ email: 1 });
 */

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  BaseEntity,
  ManyToMany,
} from 'typeorm';
import { Games } from './games.schema';

@Entity('users')
export class User extends BaseEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column({ default: false })
  emailVerified: boolean;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ nullable: true })
  password?: string;

  @Column({ nullable: true })
  avatar?: string;

  @Column({ nullable: true })
  googleId?: string;

  @Column({ default: 'pendiente' })
  status: string;

  @Column({ nullable: true })
  city: string;

  @Column({ nullable: true })
  phone?: string;

  @Column({ nullable: true })
  activationHash: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToMany(() => Games, (game) => game.users)
  games: Games[];
}
