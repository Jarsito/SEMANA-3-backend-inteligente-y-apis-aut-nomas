let tasks = [];
let idCounter = 1;

// GET - obtener todas las tareas
exports.getTasks = (req, res) => {
    const response = tasks.map(task => ({
        ...task,
        links: [
            { rel: "self", href: `/api/v1/tasks/${task.id}` },
            { rel: "update", href: `/api/v1/tasks/${task.id}` },
            { rel: "delete", href: `/api/v1/tasks/${task.id}` }
        ]
    }));

    res.status(200).json(response);
};

// GET por ID
exports.getTaskById = (req, res) => {
    const task = tasks.find(t => t.id == req.params.id);

    if (!task) {
        return res.status(404).json({ message: "Tarea no encontrada" });
    }

    res.status(200).json({
        ...task,
        links: [
            { rel: "all", href: `/api/v1/tasks` },
            { rel: "update", href: `/api/v1/tasks/${task.id}` },
            { rel: "delete", href: `/api/v1/tasks/${task.id}` }
        ]
    });
};

// POST - crear tarea
exports.createTask = (req, res) => {
    const newTask = {
        id: idCounter++,
        title: req.body.title
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
};

// PUT - actualizar
exports.updateTask = (req, res) => {
    const task = tasks.find(t => t.id == req.params.id);

    if (!task) {
        return res.status(404).json({ message: "Tarea no encontrada" });
    }

    task.title = req.body.title;

    res.status(200).json(task);
};

// DELETE - eliminar
exports.deleteTask = (req, res) => {
    const index = tasks.findIndex(t => t.id == req.params.id);

    if (index === -1) {
        return res.status(404).json({ message: "Tarea no encontrada" });
    }

    tasks.splice(index, 1);

    res.status(204).send();
};