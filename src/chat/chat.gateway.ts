import { OnGatewayConnection, OnGatewayDisconnect, OnGatewayInit, SubscribeMessage, WebSocketGateway, WebSocketServer } from "@nestjs/websockets";
import { Server } from "socket.io";

@WebSocketGateway({ cors: { origin: "*" } })
export class ChatGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
    @WebSocketServer() server: Server
    afterInit(server: any) {
        console.log("Socket init")
    }
    handleConnection(client: any, ...args: any[]) {
        const { sockets } = this.server.sockets
        console.log("Socket connected ", client.id)
        console.log("Online Usres: ", sockets.size)


    }
    handleDisconnect(client: any) {
        const { sockets } = this.server.sockets
        console.log("Socket disconnected ", client.id)
        console.log("Online Usres: ", sockets.size)
    }

    @SubscribeMessage("ping")
    pingHandler(client: any, data: any) {
        console.log("Message recived from client with id:" + client.id)
        console.log("Data: ", data)
        client.emit("pong", "Hello from server")
    }
}