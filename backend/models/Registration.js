const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema(
  {
    studentName: { type: String, required: true, trim: true },
    rollNumber: { type: String, required: true, trim: true, uppercase: true },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email"],
    },
    department: { type: String, required: true, trim: true },
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: "Event", required: true },
  },
  { timestamps: true }
);

// Same roll number cannot register for the same event twice
registrationSchema.index({ eventId: 1, rollNumber: 1 }, { unique: true });

module.exports = mongoose.model("Registration", registrationSchema);
