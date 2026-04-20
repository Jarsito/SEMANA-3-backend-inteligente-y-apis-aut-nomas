const express = require('express');
const app = express();

app.use(express.json());

// Versionado por URL
const taskRoutes = require('./src/v1/routes/taskRoutes');
app.use('/api/v1/tasks', taskRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});