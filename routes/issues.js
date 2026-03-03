// import express from "express";
// import multer from "multer";
// import Issue from "../models/issue.js";
// import authMiddleware from "../middlewares/authMiddleware.js";

// const router = express.Router();

// // Multer config
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/");
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + "-" + file.originalname);
//   },
// });

// const upload = multer({ storage });

// // ✅ CREATE ISSUE (with optional image)
// router.post(
//   "/create",
//   authMiddleware,
//   upload.single("image"),
//   async (req, res) => {
//     try {
//       const {
//         title,
//         description,
//         type,
//         priority,
//         complainantName,
//         hostelBlock,
//         roomNumber,
//       } = req.body;

//       if (
//         !title ||
//         !description ||
//         !type ||
//         !priority ||
//         !complainantName ||
//         !hostelBlock ||
//         !roomNumber
//       ) {
//         return res.status(400).json({ message: "All fields required" });
//       }

//       const issue = new Issue({
//         title,
//         description,
//         type,
//         priority,
//         complainantName,
//         hostelBlock,
//         roomNumber,
//         image: req.file ? req.file.path : null,
//       });

//       await issue.save();

//       res.status(201).json({
//         message: "Issue created successfully",
//         issue,
//       });
//     } catch (error) {
//       console.error(error);
//       res.status(500).json({ message: "Server error" });
//     }
//   }
// );

// export default router;



// const express = require("express");
// const multer = require("multer");
// const Issue = require("../models/issue");
// const authMiddleware = require("../middlewares/authMiddleware");

// const router = express.Router();

// // Multer config
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, "uploads/"),
//   filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
// });
// const upload = multer({ storage });

// // CREATE ISSUE
// router.post("/create", authMiddleware, upload.single("image"), async (req, res) => {
//   try {
//     const { title, description, type, priority, complainantName, hostelBlock, roomNumber } = req.body;

//     if (!title || !description || !type || !priority || !complainantName || !hostelBlock || !roomNumber) {
//       return res.status(400).json({ message: "All fields required" });
//     }

//     const issue = new Issue({
//       title, description, type, priority, complainantName, hostelBlock, roomNumber,
//       image: req.file ? req.file.path : null,
//     });

//     await issue.save();
//     res.status(201).json({ message: "Issue created successfully", issue });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// module.exports = router;






// const express = require("express");
// const multer = require("multer");
// const Issue = require("../models/issue");
// const authMiddleware = require("../middlewares/authMiddleware");

// const router = express.Router();

// // Multer config
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/");
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + "-" + file.originalname);
//   },
// });

// const upload = multer({ storage });

// // CREATE ISSUE (image optional)
// router.post(
//   "/create",
//   authMiddleware,
//   upload.single("image"),
//   async (req, res) => {
//     try {
//       const {
//         title,
//         description,
//         type,
//         priority,
//         complainantName,
//         hostelBlock,
//         roomNumber,
//       } = req.body;

//       if (
//         !title ||
//         !description ||
//         !type ||
//         !priority ||
//         !complainantName ||
//         !hostelBlock ||
//         !roomNumber
//       ) {
//         return res
//           .status(400)
//           .json({ message: "All fields except image are required" });
//       }

//       const issue = new Issue({
//         title,
//         description,
//         type,
//         priority,
//         complainantName,
//         hostelBlock,
//         roomNumber,
//         image: req.file ? req.file.path : null, // optional
//       });

//       await issue.save();

//       res.status(201).json({
//         message: "Issue created successfully",
//         issue,
//       });
//     } catch (error) {
//       console.error("Error in /issues/create:", error);
//       res.status(500).json({ message: "Server error" });
//     }
//   }
// );

// module.exports = router;





// const express = require("express");
// const multer = require("multer");
// const Issue = require("../models/issue");
// const authMiddleware = require("../middlewares/authMiddleware");

// const router = express.Router();

// // Multer config
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/");
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + "-" + file.originalname);
//   },
// });

// const upload = multer({ storage });

// // CREATE ISSUE (image optional)
// router.post(
//   "/create",
//   authMiddleware,
//   upload.single("image"),
//   async (req, res) => {
//     try {
//       const {
//         title,
//         description,
//         type,
//         priority,
//         complainantName,
//         hostelBlock,
//         roomNumber,
//       } = req.body;

//       if (
//         !title ||
//         !description ||
//         !type ||
//         !priority ||
//         !complainantName ||
//         !hostelBlock ||
//         !roomNumber
//       ) {
//         return res
//           .status(400)
//           .json({ message: "All fields except image are required" });
//       }

//       const issue = new Issue({
//         title,
//         description,
//         type,
//         priority,
//         complainantName,
//         hostelBlock,
//         roomNumber,
//         image: req.file ? req.file.path : null, // optional
//       });

//       await issue.save();

//       res.status(201).json({
//         message: "Issue created successfully",
//         issue,
//       });
//     } catch (error) {
//       console.error("Error in /issues/create:", error);
//       res.status(500).json({ message: "Server error" });
//     }
//   }
// );

// router.get("/", authMiddleware, async (req, res) => {
//   try {
//     const issues = await Issue.find().sort({ createdAt: -1 });
//     res.json(issues);
//   } catch (error) {
//     console.error("Error in GET /issues:", error);
//     res.status(500).json({ message: "Failed to fetch issues" });
//   }
// });

// module.exports = router;





const express = require("express");
const multer = require("multer");
const Issue = require("../models/issue");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();


const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });


router.post(
  "/create",
  authMiddleware,
  upload.single("image"),
  async (req, res) => {
    try {
      const {
        title,
        description,
        type,
        priority,
        complainantName,
        hostelBlock,
        roomNumber,
      } = req.body;

      if (
        !title ||
        !description ||
        !type ||
        !priority ||
        !complainantName ||
        !hostelBlock ||
        !roomNumber
      ) {
        return res
          .status(400)
          .json({ message: "All fields except image are required" });
      }

      const issue = new Issue({
        title,
        description,
        type,
        priority,
        complainantName,
        hostelBlock,
        roomNumber,
        image: req.file ? req.file.path : null, // optional
      });

      await issue.save();

      res.status(201).json({
        message: "Issue created successfully",
        issue,
      });
    } catch (error) {
      console.error("Error in /issues/create:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
);

router.get("/", authMiddleware, async (req, res) => {
  try {
    const issues = await Issue.find().sort({ createdAt: -1 });
    res.json(issues);
  } catch (error) {
    console.error("Error in GET /issues:", error);
    res.status(500).json({ message: "Failed to fetch issues" });
  }
});

router.get("/admin", authMiddleware, async (req, res) => {
  try {
    const { status, priority, type } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (type) filter.type = type;

    const issues = await Issue.find(filter).sort({ createdAt: -1 });
    res.json(issues);
  } catch (error) {
    console.error("Error fetching admin issues:", error);
    res.status(500).json({ message: "Failed to fetch issues" });
  }
});

router.patch("/:id/status", authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ["Pending", "In Progress", "Resolved"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const updatedIssue = await Issue.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updatedIssue) {
      return res.status(404).json({ message: "Issue not found" });
    }

    res.json({
      message: "Status updated successfully",
      issue: updatedIssue,
    });
  } catch (error) {
    console.error("Error updating issue status:", error);
    res.status(500).json({ message: "Failed to update status" });
  }
});


router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const deletedIssue = await Issue.findByIdAndDelete(req.params.id);
    if (!deletedIssue)
      return res.status(404).json({ message: "Issue not found" });

    res.json({ message: "Issue deleted successfully" });
  } catch (error) {
    console.error("Error deleting issue:", error);
    res.status(500).json({ message: "Failed to delete issue" });
  }
});

module.exports = router;
