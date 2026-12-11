import {configureStore} from '@reduxjs/toolkit'

const messages = [
    { _id: '1', authorName: 'Maya', text: 'Hello from Lugano!' },
    { _id: '2', authorName: 'Leo', text: 'Glad to be here' },
]

function messagesReducer(state = messages, action) {
    if (action.type === 'ADD_MESSAGE') {
        return [...state, action.message]
    }
    return state
}


export const store = configureStore({
    reducer: {
        messages: messagesReducer,
    }
})