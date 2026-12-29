import Course from "../models/courseModel.js";
import { v2 as cloudinary } from "cloudinary";

export const createCourse = async (req, res) => {
  try {
    const { title, description, price } = req.body;
    if ((!title, !description, !price)) {
      res.status(400).json({ message: "All fields are required" });
    }
    const { image } = req.files;
    if (!req.files || Object.keys(req.files).length === 0) {
      return res.status(400).json({ error: "No file uploaded" });
    }
    const allowedFormat = ["image/png", "image/jpeg"];
    if (!allowedFormat.includes(image.mimetype)) {
      return res
        .status(400)
        .json({ message: "File format is only png and jpg are allowed" });
    }
    const cloud_response = await cloudinary.uploader.upload(image.tempFilePath);
    if (!cloud_response || cloud_response.error) {
      return res
        .status(400)
        .json({ errors: "Error uploading files to cloudinary" });
    }

    const courseData = {
      title,
      description,
      price,
      image: {
        public_id: cloud_response.public_id,
        url: cloud_response.secure_url,
      },
    };
    // console.log(title, description, price, image);
    const course = await Course.create(courseData);
    res.json({ message: "Course created succesfully", course });
  } catch (error) {
    console.log(error);
    res.status(500).json({ errors: "Error in creating course" });
  }
};
export const updateCourse = async (req, res) => {
  const { courseId } = req.params;
  const { title, description, price, image } = req.body;

  try {
    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    await Course.updateOne(
      { _id: courseId },
      {
        title,
        description,
        price,
        image: {
          public_id: image?.public_id || course.image.public_id,
          url: image?.url || course.image.url,
        },
      },
    );

    res.status(200).json({ message: "Course updated successfully" });
  } catch (error) {
    console.log("Error in course updating", error);
    res.status(500).json({ errors: "Error in updating course" });
  }
};
export const deleteCourse = async (req, res) => {
  const { courseId } = req.params;
  try {
    const course = await Course.findByIdAndDelete({
      _id: courseId,
    });
    if (!course) {
      return res.status(404).json({ error: "Course not found" });
    }
    res.status(200).json({ message: "Course deleted successfully" });
  } catch (error) {
    res.status(500).json({ errors: "Error in course deleting" });
    console.log("Error in course deleting ", error);
  }
};
export const getCourse = async (req, res) => {
  try {
    const courses = await Course.find({});
    res.json({ courses });
  } catch (error) {
    res.status(500).json({ errors: "Eror in getting courses" });
    console.log("error to get courses", error);
  }
};
export const courseDetails = async (req, res) => {
  const { courseId } = req.params;

  try {
    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({ error: "Course not found" });
    }

    res.status(200).json({ course });
  } catch (error) {
    console.log("Error in course details", error);

    res.status(500).json({
      errors: "Error in getting course details",
    });
  }
};
