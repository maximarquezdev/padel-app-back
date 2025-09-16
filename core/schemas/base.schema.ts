import { Prop } from '@nestjs/mongoose';
import { Schema, Types } from 'mongoose';

export class Timestamp {
  @Prop()
  createdAt: Date;
  @Prop()
  updatedAt: Date;
}

export class PreviewEntity {
  @Prop()
  _id: Types.ObjectId;
  @Prop()
  displayName?: string;
  @Prop()
  description?: string;
  @Prop()
  code?: string;
  @Prop({ type: Schema.Types.Mixed })
  extraData?: any;
}
export class CreatedBy {
  @Prop({ required: true })
  _id: Types.ObjectId;
}
export class UpdatedBy {
  @Prop({ required: true })
  _id: Types.ObjectId;
}
export class BaseEntity extends PreviewEntity {
  @Prop()
  createdAt: Date;
  @Prop()
  updatedAt: Date;
  @Prop({ type: CreatedBy })
  createdBy?: CreatedBy;
  @Prop({ type: UpdatedBy })
  updatedBy?: UpdatedBy;
  @Prop()
  isDeleted?: boolean;
  @Prop()
  deletedAt?: Date;
}

enum EGeoType {
  POINT = 'Point',
  POLYGON = 'Polygon',
}

export class Geo {
  @Prop({ enum: EGeoType })
  type: string;
  @Prop()
  coordinates: number[]; //Long, Lat GeoJSON Notation
}
