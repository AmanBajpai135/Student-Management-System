const stdModules = require("../studentModules/stdModules");

// Create student
const store = async (req, res) => {
    try {
        const obj = new stdModules({
            firstName: req.body.firstName,   // ✅ fixed
            lastName: req.body.lastName,     // ✅ fixed
            enrollment: req.body.enrollment,
            sem: req.body.sem,
            branch: req.body.branch,
        });
        const student = await obj.save();
        res.status(201).send({
            message: "Student Created Successfully",
            result: student,
        });
    } catch (e) {
        res.status(500).send({ message: e.message });
    }
};

// Fetch all students
const fetch_all = async (req, res) => {
    try {
        const student = await stdModules.find();
        res.status(200).json({
            message: "Students fetched Successfully",
            result: student,
        });
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
};

// Fetch one student by ID
const fetch_one = async (req, res) => {
    try {
        const id = req.params.id;
        const student = await stdModules.findById(id);
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.status(200).json({
            message: "One Student fetched Successfully",
            result: student,
        });
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
};

// Delete student
const destroy = async (req, res) => {
    try {
        const id = req.params.id;
        const student = await stdModules.findByIdAndDelete(id);
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.status(200).json({
            message: "Student Deleted Successfully",
            result: student,
        });
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
};

// Search (can be expanded later)
const search = async (req, res) => {
    try {
        const query = req.body.query || "";
        const students = await stdModules.find({
            $or: [
                { firstName: new RegExp(query, "i") },
                { lastName: new RegExp(query, "i") },
                { branch: new RegExp(query, "i") },
            ],
        });
        res.status(200).json({
            message: "Search results",
            result: students,
        });
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
};

// Update student
const update = async (req, res) => {
    try {
        const id = req.params.id;
        const data = {
            firstName: req.body.firstName,   // ✅ fixed
            lastName: req.body.lastName,     // ✅ fixed
            enrollment: req.body.enrollment,
            sem: req.body.sem,
            branch: req.body.branch,
        };
        const student = await stdModules.findByIdAndUpdate(id, data, { new: true });
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.status(200).json({
            message: "Student Updated Successfully",
            result: student,
        });
    } catch (e) {
        res.status(500).json({ message: e.message });
    }
};

const stats = async (req, res) => {
  try {
    const total = await stdModules.countDocuments({});
    const ce = await stdModules.countDocuments({ branch: "CE" });
    const cse = await stdModules.countDocuments({ branch: "CSE" });
    const it = await stdModules.countDocuments({ branch: "IT" });

    res.json({ total, ce, cse, it });
  } catch (error) {
    res.status(500).json({ message: "Error fetching stats", error });
  }
};

module.exports = { store, fetch_all, fetch_one, destroy, search, update, stats, };
