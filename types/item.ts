
export interface List {
  itemname: string;
  id: string;
  done: boolean;
}

export const initailState: State = {
  list: [],
};

export const ActionType = {
  ADD_ITEM: "ADD_ITEM",
  REMOVE_ITEM: "REMOVE_ITEM",
  DONE_ACTION: "DONE_ACTION",
} as const;

export interface AddItemAction {
  type: typeof ActionType.ADD_ITEM;
  payload: string;
}

export interface RemoveItemAction {
  type: typeof ActionType.REMOVE_ITEM;
  payload: string;
}

export interface DONE_ACTION {
  type: typeof ActionType.DONE_ACTION;
  payload: string;
}

export type Action =
  | AddItemAction
  | RemoveItemAction
  | DONE_ACTION

export interface State {
  list: List[];
}
