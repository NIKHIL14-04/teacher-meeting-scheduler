import availabilityRepository from "../repositories/availability.repository.js";

class AvailabilityService {

  async saveAvailability(teacherId, weeklySchedule) {

    if (!weeklySchedule.length) {
      throw new Error("Weekly schedule is required.");
    }

    return await availabilityRepository.upsertAvailability(
      teacherId,
      weeklySchedule
    );
  }

  async getAvailability(teacherId) {

    const availability =
      await availabilityRepository.findByTeacher(
        teacherId
      );

    if (!availability) {
      throw new Error("Availability not found.");
    }

    return availability;
  }

  async updateAvailability(id, data) {

    return await availabilityRepository.update(
      id,
      data
    );
  }

  async deleteAvailability(id) {

    return await availabilityRepository.delete(id);

  }

}

export default new AvailabilityService();