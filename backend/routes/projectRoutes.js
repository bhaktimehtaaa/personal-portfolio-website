const express = require("express");
const router = express.Router();
const Project = require("../models/Project");

// Get all projects
router.get("/", async (req, res) => {
    try {
        const projects = await Project.find();
        res.json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Add project manually
router.post("/", async (req, res) => {
    try {
        const project = new Project(req.body);
        const savedProject = await project.save();

        res.status(201).json(savedProject);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Add sample projects
router.get("/add-sample", async (req, res) => {
    try {
        await Project.insertMany([
            {
                title: "Wedding Planning Tool",
                description: "Frontend website for planning weddings and managing events using HTML, CSS, and JavaScript.",
                technologies: "HTML, CSS, JavaScript",
                githubLink: "https://github.com/bhaktimehtaaa/Wedding-planning-tool",
                liveLink: "",
                imageUrl: ""
            },
            {
                title: "Food Macro Logger",
                description: "C++ application that helps users track calories, protein, carbohydrates, and fats.",
                technologies: "C++",
                githubLink: "",
                liveLink: "",
                imageUrl: ""
            },
            {
                title: "Personal Portfolio Website",
                description: "Full-stack portfolio website built with HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB.",
                technologies: "HTML, CSS, JavaScript, Node.js, Express.js, MongoDB",
                githubLink: "",
                liveLink: "",
                imageUrl: ""
            },
            {
                title: "Task Manager App",
                description: "CRUD application built using Node.js, Express.js, and MongoDB to manage daily tasks.",
                technologies: "Node.js, Express.js, MongoDB",
                githubLink: "",
                liveLink: "",
                imageUrl: ""
            },
            {
                title: "Student Management System",
                description: "Full-stack application to add, update, delete, and manage student records.",
                technologies: "Node.js, Express.js, MongoDB",
                githubLink: "",
                liveLink: "",
                imageUrl: ""
            }
        ]);

        res.send("5 Sample Projects Added Successfully");
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;