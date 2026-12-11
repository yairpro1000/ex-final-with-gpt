import { MessageItem } from "../cmps/MessageItem.jsx"
import { useState } from "react"
import { useSelector, useDispatch } from "react-redux"

export function GuestbookPage() {
    const [text, setText] = useState('')
    
    const messages = useSelector(state => state.messages)
    const dispatch = useDispatch()
    

    // function onAddTestMessage() {
    //     const testMessage = {
    //             _id: crypto.randomUUID(),
    //             authorName: 'Guest',
    //             text: 'My first Redux message',
    //     }

    //     dispatch({ type: 'ADD_MESSAGE', message: testMessage })
    // }

    

    function onSubmitMessage(event) {
        event.preventDefault()

        const trimmedText = text.trim()
        if (!trimmedText) return

        const message = {
            _id: crypto.randomUUID(),
            authorName: 'Guest',
            text: trimmedText
        }

        dispatch({type: 'ADD_MESSAGE', message})
    }

    return (
        <main>
            <h1>Live Guesbook</h1>
            {/* <button onClick={onAddTestMessage}>Add test message</button> */}

            <form onSubmit={onSubmitMessage}>
                <label htmlFor="message">Message</label>
                <input
                    type="text"
                    id="message"
                    value={text}
                    onChange={event => setText(event.target.value)}
                />
                <button type="submit">Post</button>
            </form>

            <ul>
                {
                    messages.map(message => (
                        <MessageItem key={message._id} message={message} />
                    ))}
            </ul>
        </main>
    )
}