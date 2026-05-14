import React from "react";
import {
  StyledItem,
  StyledList,
  StyledText,
  StyledTitle,
    StyledAddBtn,
  StyledDeleteBtn,
  StyledInput,
} from "./TaskList.styled";
import { Box } from "../Box";

class TasktList extends React.Component {
    tasks = [
        { id: 0, text: "Купити молоко" },
        { id: 1, text: "Зробити каву" },
        { id: 2, text: "Подумати про життя" }
    ];
    inputValue = "";
    taskId = 3;

    handelValueUpdate = (event) => {
        this.inputValue = event.target.value
        console.log(this.inputValue)
    }
    deleteTask = (id) => {
        const index = this.tasks.findIndex(task => task.id === id);
        if (index !== -1) {
            this.tasks.splice(index, 1);
            this.forceUpdate(); 
        }
    }

    createTask = () => {
        const newTask = {
            id: this.taskId,
            text: this.inputValue,
        }
        this.taskId += 1;
        console.log(this.taskId)
        this.tasks.push(newTask) 
        console.log(this.tasks)
         this.forceUpdate(); 
    }

    render() {
    return (
      <>
        <StyledTitle>Task list</StyledTitle>
        <Box>
          <StyledInput placeholder="type here"  onInput = {this.handelValueUpdate} />
          <StyledAddBtn onClick={this.createTask}>add task</StyledAddBtn>
        </Box>
            <StyledList>
            {this.tasks.map((task) => (
                <StyledItem key={task.id}>{task.text}  <StyledDeleteBtn onClick={() => this.deleteTask(task.id)}>Delete</StyledDeleteBtn></StyledItem>
            ))}
        </StyledList>
      </>
    );
  }
}

export default TasktList;
