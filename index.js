let taskArray = [];
      const taskInput = document.querySelector('.task-input')

      document.querySelector('.enter-button')
        .addEventListener('click', () => {
          inputTask();
          renderTaskHTML();
        })

      function renderTaskHTML() {
        let taskHTML = '';
        taskArray.forEach((taskData, index) => {
          taskHTML += `
            <div class="task" data-task-index=${index}>
              <div class="task-left">
                <input type="checkbox" class="task-checkbox" ${taskData.checked ? "checked" : ''}>
                <p class="task-text ${taskData.checked ? "task-text-cleared" : ''}">${taskData.text}</p>
              </div>
              <img class="delete-button" src="./img/trash-delete-bin-svgrepo-com.svg">
            </div>
          `;

          document.querySelector('.task-container').innerHTML = taskHTML;

          document.querySelectorAll('.task').forEach((task) => {
            const checkbox = task.querySelector('.task-checkbox');
            const text = task.querySelector('.task-text');
            const deleteButton = task.querySelector('.delete-button');
            const taskIndex = task.dataset.taskIndex;
            let checked = taskArray[task.dataset.taskIndex].checked;

            checkbox.addEventListener('click', () => {
              if(taskArray[task.dataset.taskIndex].checked) {
                text.classList.remove('task-text-cleared');
                taskArray[task.dataset.taskIndex].checked = false;
              } else {
                text.classList.add('task-text-cleared');
                taskArray[task.dataset.taskIndex].checked = true;
              }
            })

            deleteButton.addEventListener('click', () => {
              
              taskArray.splice(taskIndex, 1);
              task.classList.add('deleted')
              renderTaskHTML();
            })
          })
        })

        
        
        
      };

      taskInput.addEventListener('keydown', (event) => {
        if(event.key === "Enter") {
          document.querySelector('.enter-button').click();
        }
        
      })

      function inputTask() {
        if(taskInput.value) {
          taskArray.push({
            text: taskInput.value,
            checked: false
          });
          taskInput.value = '';
        }
      }
