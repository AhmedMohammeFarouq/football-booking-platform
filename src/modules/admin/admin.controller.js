// import { Router } from "express";
// import * as adminService from "./admin.service.js";
// const router = Router();

// router.get("/test", adminService.test);

// export default router;
const adminService = require('./admin.service');

class AdminController {
  // Users
  async getUsers(req, res) {
    try {
      const users = await adminService.getAllUsers();
      res.status(200).json({ success: true, data: users });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  async deleteUser(req, res) {
    try {
      const result = await adminService.deleteUser(req.params.id);
      res.status(200).json({ success: true, message: result.message });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // Fields
  async getFields(req, res) {
    try {
      const fields = await adminService.getAllFields();
      res.status(200).json({ success: true, data: fields });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  async approveField(req, res) {
    try {
      const field = await adminService.approveField(req.params.id);
      res.status(200).json({ success: true, message: 'Field approved', data: field });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  async rejectField(req, res) {
    try {
      const field = await adminService.rejectField(req.params.id);
      res.status(200).json({ success: true, message: 'Field rejected', data: field });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  async deleteField(req, res) {
    try {
      const result = await adminService.deleteField(req.params.id);
      res.status(200).json({ success: true, message: result.message });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // Bookings
  async getBookings(req, res) {
    try {
      const bookings = await adminService.getAllBookings();
      res.status(200).json({ success: true, data: bookings });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Reviews
  async getReviews(req, res) {
    try {
      const reviews = await adminService.getAllReviews();
      res.status(200).json({ success: true, data: reviews });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  async deleteReview(req, res) {
    try {
      const result = await adminService.deleteReview(req.params.id);
      res.status(200).json({ success: true, message: result.message });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // Statistics
  async getStatistics(req, res) {
    try {
      const stats = await adminService.getStatistics();
      res.status(200).json({ success: true, data: stats });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = new AdminController();