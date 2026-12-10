import bcrypt from "bcryptjs";
import { Schema, model, type HydratedDocument, type InferSchemaType } from "mongoose";

const adminSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
  },
  {
    timestamps: true,
    id: false,
    toJSON: {
      transform: (_doc, ret: Record<string, any>) => {
        const id = ret._id?.toString();
        ret._id = id;
        if (ret.id === undefined) ret.id = id;
        delete ret.__v;
        delete ret.passwordHash;
        return ret;
      },
    },
  },
);

adminSchema.methods.comparePassword = function (
  this: { passwordHash: string },
  plain: string,
): Promise<boolean> {
  return bcrypt.compare(plain, this.passwordHash);
};

export type Admin = InferSchemaType<typeof adminSchema>;

export type AdminMethods = {
  comparePassword(plain: string): Promise<boolean>;
};

export type AdminDocument = HydratedDocument<Admin, AdminMethods>;

export const AdminModel = model("Admin", adminSchema);

export default AdminModel;
