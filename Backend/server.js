const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/portfolio_db')
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads'),
    filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

const homeSchema = new mongoose.Schema({
    name: { type: String, required: [true, 'Name is required'] },
    desc: { type: String, required: [true, 'Description is required'] },
    projCount: { type: Number, required: [true, 'Project count is required'] },
    coretools: { type: Number, required: [true, 'Core tools is required'] },
    focusedTeam: { type: Number, required: [true, 'Focused team is required'] },
    imgURL: { type: String, required: [true, 'Image URL is required'] }
});
const Home = mongoose.model('Home', homeSchema);

const aboutSchema = new mongoose.Schema({
    name: { type: String, required: [true, 'Name is required'] },
    desc: { type: String, required: [true, 'Description is required'] },
    facebook: { type: String, default: '' },
    github: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    imgURL: { type: String, required: [true, 'Image URL is required'] }
});
const About = mongoose.model('About', aboutSchema);

const projectSchema = new mongoose.Schema({
    name: { type: String, required: [true, 'Project name is required'] },
    desc: { type: String, required: [true, 'Description is required'] },
    projects: [{
        catog: { type: String, required: true },
        projname: { type: String, required: true }
    }]
});
const Project = mongoose.model('Project', projectSchema);

const skillsSchema = new mongoose.Schema({
    name: { type: String, required: [true, 'Skill name is required'] },
    desc: { type: String, required: [true, 'Description is required'] },
    skill: [{ type: String }]
});
const Skill = mongoose.model('Skill', skillsSchema);

const footrecSchema = new mongoose.Schema({
    name: { type: String, required: [true, 'Name is required'] },
    desc: { type: String, required: [true, 'Description is required'] }
});
const Footrec = mongoose.model('Footrec', footrecSchema);

const messageSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    message: { type: String, required: true, trim: true },
    read: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now }
});

const Message = mongoose.model('Message', messageSchema);
//Contuct-us
app.get('/api/messages', async (req, res) => {
    try {
        const messages = await Message.find().sort({ createdAt: -1 });
        res.json(messages);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/messages', async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        const newMessage = await Message.create({
            name,
            email,
            message
        });

        res.status(201).json({ message: 'Message sent successfully', data: newMessage });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.put('/api/messages/:id/read', async (req, res) => {
    try {
        const message = await Message.findByIdAndUpdate(
            req.params.id,
            { read: true },
            { new: true }
        );

        if (!message) {
            return res.status(404).json({ error: 'Message not found' });
        }

        res.json(message);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.delete('/api/messages/:id', async (req, res) => {
    try {
        const message = await Message.findByIdAndDelete(req.params.id);

        if (!message) {
            return res.status(404).json({ error: 'Message not found' });
        }

        res.json({ message: 'Message deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/messages', async (req, res) => {
    try {
        const result = await Message.deleteMany({});
        res.json({ message: `Deleted ${result.deletedCount} messages` });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// Home
app.post('/api/home', upload.single('img'), async (req, res) => {
    try {
        const home = await Home.create({
            ...req.body,
            imgURL: req.file?.filename
        });
        res.json(home);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.get('/api/home', async (req, res) => {
    try {
        const home = await Home.find();
        res.json(home);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
})

app.put('/api/home/:id', upload.single('img'), async (req, res) => {
    try {
        const home = await Home.findById(req.params.id);
        if (!home) return res.status(404).json({ error: "Not found" });

        if (req.file) {
            const old = path.join(__dirname, "uploads", home.imgURL);
            if (fs.existsSync(old)) fs.unlinkSync(old);
            home.imgURL = req.file.filename;
        }

        Object.assign(home, req.body);
        await home.save();
        res.json(home);

    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.delete('/api/home/:id', async (req, res) => {
    try {
        const home = await Home.findByIdAndDelete(req.params.id);
        if (!home) return res.status(404).json({ error: "Not found" });

        const img = path.join(__dirname, "uploads", home.imgURL);
        if (fs.existsSync(img)) fs.unlinkSync(img);

        res.json({ message: "Deleted" });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
//-----------------------------------------//
// About
app.post('/api/about', upload.single('img'), async (req, res) => {
    try {
        const about = await About.create({
            ...req.body,
            imgURL: req.file?.filename
        });
        res.json(about);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.get('/api/about', async (req, res) => {
    try {
        const about = await About.find();
        res.json(about);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
})

app.put('/api/about/:id', upload.single('img'), async (req, res) => {
    try {
        const about = await About.findById(req.params.id);
        if (!about) return res.status(404).json({ error: "Not found" });

        if (req.file) {
            const old = path.join(__dirname, "uploads", about.imgURL);
            if (fs.existsSync(old)) fs.unlinkSync(old);
            about.imgURL = req.file.filename;
        }

        Object.assign(about, req.body);
        await about.save();

        res.json(about);
    } catch (err) { res.status(400).json({ error: err.message }); }
});

app.delete('/api/about/all', async (req, res) => {
    try {
        const result = await About.deleteMany({});
        res.json({ message: `Deleted ${result.deletedCount} records` });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
//-----------------------------------------//
// Project
app.post('/api/projects', async (req, res) => {
    try {
        const project = await Project.create(req.body);
        res.json(project);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.put('/api/projects/:id', async (req, res) => {
    try {
        const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!project) return res.status(404).json({ error: "Not found" });
        res.json(project);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});
app.get('/api/projects', async (req, res) => {
    try { res.json(await Project.find()); }
    catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/projects/:id', async (req, res) => {
    try {
        const project = await Project.findByIdAndDelete(req.params.id);
        if (!project) return res.status(404).json({ error: "Not found" });

        const img = path.join(__dirname, "uploads", project.imgURL);
        if (fs.existsSync(img)) fs.unlinkSync(img);

        res.json({ message: "Deleted" });

    } catch (err) { res.status(500).json({ error: err.message }); }
});
//-----------------------------------------//
// Skills
app.post('/api/skills', async (req, res) => {
    try {
        const skill = await Skill.create(req.body);
        res.json(skill);
    } catch (err) { res.status(400).json({ error: err.message }); }
});

app.get('/api/skills', async (req, res) => {
    try { res.json(await Skill.find()); }
    catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/skills/:id', async (req, res) => {
    try { res.json(await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true })); }
    catch (err) { res.status(400).json({ error: err.message }); }
});

app.delete('/api/skills/:id', async (req, res) => {
    try { res.json(await Skill.findByIdAndDelete(req.params.id)); }
    catch (err) { res.status(500).json({ error: err.message }); }
});
//-----------------------------------------//
// Footrec
app.post('/api/footrec', async (req, res) => {
    try { res.json(await Footrec.create(req.body)); }
    catch (err) { res.status(400).json({ error: err.message }); }
});

app.get('/api/footrec', async (req, res) => {
    try { res.json(await Footrec.find()); }
    catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/footrec/:id', async (req, res) => {
    try { res.json(await Footrec.findByIdAndUpdate(req.params.id, req.body, { new: true })); }
    catch (err) { res.status(400).json({ error: err.message }); }
});

app.delete('/api/footrec', async (req, res) => {
    try {
        const result = await Footrec.deleteMany({});
        res.json({ message: `Deleted ${result.deletedCount} records` });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
//-----------------------------------------//

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
