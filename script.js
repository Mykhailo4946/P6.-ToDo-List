function addTask() {
    // 1. Отримуємо поле вводу
    const taskInput = document.getElementById("taskInput");
    const taskText = taskInput.value.trim(); // Прибираємо пробіли

    // 2. Перевіряємо - якщо пусто, нічого не робимо
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // 3. Створюємо <li>
    const li = document.createElement("li");

    // 4. Створюємо кнопку "Complete"
    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✔";
    completeBtn.onclick = function () {
        li.firstChild.classList.toggle("completed");
    };

    // 5. Створюємо текст завдання
    const taskSpan = document.createElement("span");
    taskSpan.textContent = taskText;

    // 6. Створюємо кнопку "Remove"
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.classList.add("remove-btn");
    removeBtn.onclick = function () {
        li.remove();
    };

    // 7. Додаємо кнопки та текст всередину <li>
    li.appendChild(completeBtn);
    li.appendChild(taskSpan);
    li.appendChild(removeBtn);

    // 8. Додаємо <li> у <ul>
    document.getElementById("taskList").appendChild(li);

    // 9. Очищаємо поле вводу
    taskInput.value = "";
}
