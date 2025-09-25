import { Types } from 'mongoose';

export type TProject = {
  name: string;
  description?: string;
  created_by: Types.ObjectId;
};
