import Availability from "../models/Availability.js";

class AvailabilityRepository {
  async create(data) {
    return await Availability.create(data);
  }

  async findByTeacher(teacherId) {
    return await Availability.findOne({
      teacher: teacherId,
    });
  }

  async update(id, data) {
    return await Availability.findByIdAndUpdate(
      id,
      data,
      {
        new: true,
        runValidators: true,
      }
    );
  }

  async upsertAvailability(teacherId, weeklySchedule) {
    return await Availability.findOneAndUpdate(
      {
        teacher: teacherId,
      },
      {
        teacher: teacherId,
        weeklySchedule,
      },
      {
        new: true,
        upsert: true,
      }
    );
  }

  async delete(id) {
    return await Availability.findByIdAndDelete(id);
  }

  async findScheduleByDay(teacherId, day) {
    const availability =
      await Availability.findOne({
        teacher: teacherId,
      });

    if (!availability) return null;

    return availability.weeklySchedule.find(
      (item) =>
        item.day === day &&
        item.isAvailable === true
    );
  }
}

export default new AvailabilityRepository();