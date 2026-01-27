const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const port = process.env.PORT || 3000;

// Set up file storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

const upload = multer({ storage: storage });

// API Endpoints
app.post('/api/convert/pdf-to-word', upload.single('file'), (req, res) => {
    // Placeholder for PDF to Word conversion logic
    console.log('File uploaded:', req.file);

    // Auto-delete the file after 1 minute
    setTimeout(() => {
        fs.unlink(req.file.path, (err) => {
            if (err) {
                console.error('Error deleting file:', err);
            } else {
                console.log('File deleted:', req.file.path);
            }
        });
    }, 60000);

    res.json({
        message: 'File converted successfully. (Placeholder)',
        downloadUrl: `/downloads/placeholder.docx`
    });
});

app.post('/api/convert/pdf-to-excel', upload.single('file'), (req, res) => {
    // Placeholder for PDF to Excel conversion logic
    console.log('File uploaded:', req.file);

    // Auto-delete the file after 1 minute
    setTimeout(() => {
        fs.unlink(req.file.path, (err) => {
            if (err) {
                console.error('Error deleting file:', err);
            } else {
                console.log('File deleted:', req.file.path);
            }
        });
    }, 60000);

    res.json({
        message: 'File converted successfully. (Placeholder)',
        downloadUrl: `/downloads/placeholder.xlsx`
    });
});

// Serve the frontend
app.use(express.static(path.join(__dirname, '../frontend')));
app.use('/downloads', express.static(path.join(__dirname, 'downloads')));

// Create an uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');

// Asynchronously create the uploads directory and start the server.
// This ensures the uploads directory exists before the server starts accepting requests, preventing a race condition.
fs.mkdir(uploadsDir, { recursive: true }, (err) => {
    if (err) {
        return console.error('Error creating uploads directory:', err);
    }

    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
});
