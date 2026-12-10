import { Schema, model, type InferSchemaType } from "mongoose";

const messageSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
    read: { type: Boolean, default: false },
  },
  {
    timestamps: true,
    id: false,
    toJSON: {
      transform: (_doc, ret: Record<string, unknown>) => {
        const id = ret._id?.toString();
        ret._id = id;
        if (ret.id === undefined) ret.id = id;
        delete ret.__v;
        return ret;
      },
    },
  },
);

export type Message = InferSchemaType<typeof messageSchema>;

export const MessageModel = model("Message", messageSchema);

export default MessageModel;
