import User from "../models/User.js";

class UserRepository {

  // Create User
  async create(data) {
    return await User.create(data);
  }

  // Find By Id
  async findById(id) {
    return await User.findById(id);
  }

  // Find By Email
  async findByEmail(email) {
    return await User.findOne({ email });
  }

  // Find By Google Id
  async findByGoogleId(googleId) {
    return await User.findOne({ googleId });
  }

  // Update User
  async update(id, data) {
    return await User.findByIdAndUpdate(
      id,
      data,
      {
        new: true,
        runValidators: true,
      }
    );
  }

  // Delete User
  async delete(id) {
    return await User.findByIdAndDelete(id);
  }

  // Get All Users
  async findAll(filter = {}) {
    return await User.find(filter);
  }

}

export default new UserRepository();