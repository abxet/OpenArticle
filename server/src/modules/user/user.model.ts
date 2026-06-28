import { Schema, model } from "mongoose";
import { IUser } from "./user.interface";
import { UserRole } from "../../shared/constants/role";

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
      select: false,
    },

    role: {
      type: String,
      enum: Object.values(UserRole),
      default: UserRole.READER,
    },

    bio: {
        type: String,
    },

    avatar: {
        type: String,
        default: "",
    },
    isActive: {
  type: Boolean,
  default: true,
},
    bookmarks: [
      {
        type: Schema.Types.ObjectId,
        ref: "Article",
      },
    ],
  },
  {
    timestamps: true,
  }
);

export const User = model<IUser>("User", userSchema);