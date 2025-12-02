//import { Action } from "redux"
import { Todo, Action, ActionTypes } from "../actions";

export const todoReducer = (state: Todo[] = [], action: Action): Todo[] => {


  switch (action.type) {
    case ActionTypes.fetchTodos:
      return action.payload;

    case ActionTypes.deleteTodo:
      return state.filter((todo: Todo) => todo.id !== action.payload)
    default: return state;
  }
}