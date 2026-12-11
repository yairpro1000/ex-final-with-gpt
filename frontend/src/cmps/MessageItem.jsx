export function MessageItem({ message }) {
    return (
        <li>
            <strong>{message.authorName}</strong>
            <p>{message.text}</p>
        </li>
    )
}