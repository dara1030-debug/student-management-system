
import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    course: { type: String, required: true },
    allowance: { type: Number, required: true, default: 0 },
    year: { type: Number, required: true, default: 1 },
    age: { type: Number, required: true, default: 18 },
    gpa: { type: Number, min: 0, max: 4, default: 0 },
    status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
  },
  { timestamps: true }
);


studentSchema.pre("save", function () {
  if (this.allowance === 0) this.status = "Inactive";
  else this.status = "Active";
});


studentSchema.pre("findOneAndUpdate", function () {
  const update = this.getUpdate();
  if (update.allowance !== undefined) {
    if (update.allowance === 0) update.status = "Inactive";
    else update.status = "Active";
  }
});

const Student = mongoose.model("Student", studentSchema);

export default Student;