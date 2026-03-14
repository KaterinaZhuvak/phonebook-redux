export const ADD_CONTACT = "ADD_CONTACT";
export const DELETE_CONTACT = "DELETE_CONTACT";
export const CHANGE_FILTER = "CHANGE_FILTER";

export const addContact = (name, number) => ({
  type: ADD_CONTACT,
  payload: {
    id: Date.now(),
    name,
    number
  }
});

export const deleteContact = id => ({
  type: DELETE_CONTACT,
  payload: id
});

export const changeFilter = value => ({
  type: CHANGE_FILTER,
  payload: value
});