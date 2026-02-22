import { ConnectedSocket, MessageBody, SubscribeMessage, WebSocketGateway, WebSocketServer } from "@nestjs/websockets";
import { Server, Socket } from "socket.io";

interface User {
    id: number
    username: string
    socketId: string
}

interface JoinPayload {
    roomName: string
    user: User

}

interface Message {
    message: string
    user: User
    time: string
    roomName: string
}

@WebSocketGateway({
    cors: { origin: "*" }
})

export class IndexGateway {
    @WebSocketServer() server: Server

    @SubscribeMessage("join_room")
    async joinRoom(@ConnectedSocket() client: Socket, @MessageBody() data: JoinPayload) {
        console.log(data)
        if (client.id && data?.roomName) {
            if (client.rooms.has(data.roomName)) {
                console.log(" already join in: " + data.roomName + " with socket id: " + client.id)
            } else {
                client.join(data.roomName)
            }
        } else {
            client.emit("exception", { message: "you are disconnected" })
        }
    }


    @SubscribeMessage("server-chat")
    async serverChat(@ConnectedSocket() client: Socket, @MessageBody() data: Message) {
        // process (save message in db, validate rooms and user connected, authorization user)
        if (data.roomName) {
            return this.server.to(data.roomName).emit("client-chat", data)
        }
        return client.emit("exception", { message: "room not found" })

    }
}
