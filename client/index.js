let message = []
const socket = io("http://localhost:3000")

socket.on("connect", () => {
    console.log("Connected to server")
})


socket.on("client-chat", (data) => {
    const { user, roomname, time } = data
    const message = `
            <div class="${username === user.username ? "sent" : "received"} message-row">
                <div class="bubble">${data.message}</div>
            </div>
    `
    const chatMessages = document.querySelector("#chat-messages")
    chatMessages.innerHTML += message
    // message.push(message)

})

const roomName = prompt("enter your room name: ", "node-js")
const username = prompt("enter your name: ", "alireza")
const msgInput = document.querySelector("#msg-input")
const sendBtn = document.querySelector("#btn-send")
const usernameTag = document.querySelector("#username")
const groupNameTag = document.querySelector("#group-name")



sendBtn.addEventListener("click", () => {
    usernameTag.innerHTML = username
    groupNameTag.innerHTML = roomName
    const message = msgInput.value
    if (roomName && username) {
        socket.emit("join_room", {
            roomName,
            user: {
                username,
                socketId: socket.id
            }
        })
        socket.emit("server-chat", {
            message,
            roomName,
            user: {
                username,
                socketId: socket.id
            },
            time: new Date().toISOString()
        })
    } else {
        alert("please inter data")
    }


})

socket.on("exception", (data) => {
    console.log(data)
})


socket.on("disconnected", () => {
    console.log("disconncted")
})