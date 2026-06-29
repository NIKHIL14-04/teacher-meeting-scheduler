import availabilityService from "../services/availability.service.js";

class AvailabilityController {

  async save(req, res, next) {

    try {

      const availability =
        await availabilityService.saveAvailability(
          req.user.id,
          req.body.weeklySchedule
        );

      res.status(201).json({
        success: true,
        message: "Availability saved successfully.",
        data: availability,
      });

    } catch (error) {

      next(error);

    }

  }

  async get(req, res, next) {

    try {

      const availability =
        await availabilityService.getAvailability(
          req.user.id
        );

      res.json({
        success: true,
        data: availability,
      });

    } catch (error) {

      next(error);

    }

  }

  async update(req, res, next) {

    try {

      const availability =
        await availabilityService.updateAvailability(
          req.params.id,
          req.body
        );

      res.json({
        success: true,
        message: "Availability updated successfully.",
        data: availability,
      });

    } catch (error) {

      next(error);

    }

  }

  async delete(req, res, next) {

    try {

      await availabilityService.deleteAvailability(
        req.params.id
      );

      res.json({
        success: true,
        message: "Availability deleted successfully.",
      });

    } catch (error) {

      next(error);

    }

  }

}

export default new AvailabilityController();