document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const dateInput = document.getElementById('dateInput');
    const addButton = document.getElementById('addButton');
    const deleteAllButton = document.getElementById('deleteAllButton');
    const taskListBody = document.getElementById('taskListBody');

    // Array untuk menyimpan data tugas
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    // Fungsi untuk menyimpan data ke Local Storage
    const saveTasks = () => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    };

    // Fungsi untuk render (menampilkan) daftar tugas
    const renderTasks = (taskList = tasks) => {
        taskListBody.innerHTML = ''; // Kosongkan tabel

        if (taskList.length === 0) {
            // Tampilkan pesan "No task found"
            const row = taskListBody.insertRow();
            const cell = row.insertCell(0);
            cell.colSpan = 4;
            cell.className = 'no-task-found';
            cell.textContent = 'No task found';
            return;
        }

        taskList.forEach((task, index) => {
            const row = taskListBody.insertRow();
            row.id = `task-${task.id}`;

            // Kolom 1: Task
            row.insertCell(0).textContent = task.name;

            // Kolom 2: Due Date
            row.insertCell(1).textContent = task.date;

            // Kolom 3: Status
            const statusCell = row.insertCell(2);
            statusCell.textContent = task.completed ? 'DONE' : 'PENDING';
            statusCell.className = task.completed ? 'status-done' : 'status-pending';

            // Kolom 4: Actions (Delete dan Toggle Status)
            const actionsCell = row.insertCell(3);
            actionsCell.className = 'actions-cell';
            
            // Tombol Toggle Status
            const toggleButton = document.createElement('button');
            toggleButton.innerHTML = task.completed ? '&#10003;' : '&#10003;'; // Checkmark
            toggleButton.title = task.completed ? 'Tandai Belum Selesai' : 'Tandai Selesai';
            toggleButton.onclick = () => toggleTaskStatus(task.id);

            // Tombol Delete
            const deleteButton = document.createElement('button');
            deleteButton.innerHTML = '&#10005;'; // X mark
            deleteButton.title = 'Hapus Tugas';
            deleteButton.onclick = () => deleteTask(task.id);
            
            actionsCell.appendChild(toggleButton);
            actionsCell.appendChild(deleteButton);
        });
    };

    // Fungsi untuk menambah tugas
    const addTask = () => {
        const taskName = taskInput.value.trim();
        const dueDate = dateInput.value.trim() || 'N/A'; // Default jika tanggal kosong

        if (taskName === '') {
            alert('Tugas tidak boleh kosong!');
            return;
        }

        const newTask = {
            id: Date.now(), // ID unik berdasarkan timestamp
            name: taskName,
            date: dueDate,
            completed: false
        };

        tasks.push(newTask);
        saveTasks();
        renderTasks();

        // Bersihkan input
        taskInput.value = '';
        dateInput.value = '';
    };

    // Fungsi untuk menghapus tugas
    const deleteTask = (id) => {
        tasks = tasks.filter(task => task.id !== id);
        saveTasks();
        renderTasks();
    };

    // Fungsi untuk mengubah status tugas
    const toggleTaskStatus = (id) => {
        const task = tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        }
    };

    // Fungsi untuk menghapus semua tugas
    const deleteAllTasks = () => {
        if (confirm('Anda yakin ingin menghapus SEMUA tugas?')) {
            tasks = [];
            saveTasks();
            renderTasks();
        }
    };

    // Event Listeners
    addButton.addEventListener('click', addTask);
    deleteAllButton.addEventListener('click', deleteAllTasks);

    // Render tugas saat halaman dimuat
    renderTasks();
});
