// import { Router } from "express";
// import * as adminService from "./admin.service.js";
// const router = Router();

// router.get("/test", adminService.test);

// export default router;
import adminService from './admin.service.js';

class AdminController {
  getUsers = async (req, res) => {
    try {
      const users = await adminService.getAllUsers();
      res.status(200).json({ success: true, data: users });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  };

  deleteUser = async (req, res) => {
    try {
      const result = await adminService.deleteUser(req.params.id);
      res.status(200).json({ success: true, message: result.message });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  };

  getFields = async (req, res) => {
    try {
      const fields = await adminService.getAllFields();
      res.status(200).json({ success: true, data: fields });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  };

  approveField = async (req, res) => {
    try {
      const field = await adminService.approveField(req.params.id);
      res.status(200).json({ success: true, message: 'Field approved', data: field });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  };

  rejectField = async (req, res) => {
    try {
      const field = await adminService.rejectField(req.params.id);
      res.status(200).json({ success: true, message: 'Field rejected', data: field });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  };

  deleteField = async (req, res) => {
    try {
      const result = await adminService.deleteField(req.params.id);
      res.status(200).json({ success: true, message: result.message });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  };

  getBookings = async (req, res) => {
    try {
      const bookings = await adminService.getAllBookings();
      res.status(200).json({ success: true, data: bookings });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  };

  getReviews = async (req, res) => {
    try {
      const reviews = await adminService.getAllReviews();
      res.status(200).json({ success: true, data: reviews });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  };

  deleteReview = async (req, res) => {
    try {
      const result = await adminService.deleteReview(req.params.id);
      res.status(200).json({ success: true, message: result.message });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  };

  getStatistics = async (req, res) => {
    try {
      const stats = await adminService.getStatistics();
      res.status(200).json({ success: true, data: stats });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  };
}

export default new AdminController();